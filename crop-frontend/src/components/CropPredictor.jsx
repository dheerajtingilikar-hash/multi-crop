import React, { useState, useEffect } from "react";
import anime from "animejs";

const apiUrl = "http://127.0.0.1:8000/predict"; // FastAPI endpoint

const colors = ["#34D399", "#60A5FA", "#FBBF24"]; // Green, Blue, Yellow for top 3

export default function CropPredictor() {
  const [imagePreview, setImagePreview] = useState(null);
  const [predictedClass, setPredictedClass] = useState("");
  const [top3, setTop3] = useState([]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);

      anime({
        targets: "#preview",
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 800,
        easing: "easeOutElastic(1, .8)",
      });
    };
    reader.readAsDataURL(file);
  };

  const predict = async () => {
    if (!imagePreview) {
      alert("Please upload an image first!");
      return;
    }

    const fileInput = document.querySelector("#imgUpload").files[0];
    const formData = new FormData();
    formData.append("file", fileInput);

    const response = await fetch(apiUrl, { method: "POST", body: formData });
    const data = await response.json();

    setPredictedClass(data.predicted_class);
    setTop3(data.top_3_predictions);

    anime({
      targets: "#predicted",
      translateX: [-100, 0],
      opacity: [0, 1],
      duration: 1000,
      easing: "easeOutExpo",
    });

    // Animate progress bars
    setTimeout(() => {
      data.top_3_predictions.forEach((t, i) => {
        anime({
          targets: `#bar-${i}`,
          width: `${(t.probability * 100).toFixed(1)}%`,
          duration: 1200,
          easing: "easeOutExpo",
        });
      });
    }, 100);
  };

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold mb-4">🌱 Smart Crop Predictor</h1>
      <input
        id="imgUpload"
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="mb-4"
      />
      <br />
      <button
        onClick={predict}
        className="mt-4 px-6 py-2 bg-green-500 text-white rounded-lg hover:scale-105 transition-transform"
      >
        Predict
      </button>

      {imagePreview && (
        <div>
          <img
            id="preview"
            src={imagePreview}
            alt="Preview"
            className="mx-auto mt-4 rounded-lg shadow-md"
          />
        </div>
      )}

      {predictedClass && (
        <p
          id="predicted"
          className="mt-4 text-xl font-semibold bg-white inline-block px-4 py-2 rounded-lg shadow-md"
        >
          🌱 Predicted Crop Class: {predictedClass}
        </p>
      )}

      {top3.length > 0 && (
        <div
          id="top3"
          className="mt-6 mx-auto w-3/4 max-w-md text-left space-y-4"
        >
          {top3.map((t, i) => (
            <div
              key={i}
              className="p-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow relative"
              title={`${(t.probability * 100).toFixed(2)}% probability`}
            >
              <p className="font-semibold mb-1">{t.crop_name}</p>
              <div className="bg-gray-200 rounded-full h-5">
                <div
                  id={`bar-${i}`}
                  className="h-5 rounded-full"
                  style={{
                    width: "0%",
                    backgroundColor: colors[i] || "#34D399",
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
