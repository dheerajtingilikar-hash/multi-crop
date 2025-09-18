import React, { useState } from "react";
import { predictCrop } from "../api/api";

export default function Hero() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) return alert("Please upload an image first!");
    try {
      const res = await predictCrop(file);
      setResult(res.predicted_class);
    } catch (err) {
      alert("Error predicting crop");
    }
  };

  return (
    <section className="bg-animated min-h-screen flex flex-col justify-center items-center text-center text-white px-4">
      <h1 className="mt-6 text-4xl md:text-6xl font-bold font-poppins">
        Smart Crop Predictor
      </h1>

      <input type="file" onChange={handleFileChange} className="mt-6" />
      <button
        onClick={handleSubmit}
        className="mt-4 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-2xl shadow-lg text-lg font-semibold transition"
      >
        Predict Crop
      </button>

      {result !== null && (
        <p className="mt-6 text-xl">🌱 Predicted Crop Class: {result}</p>
      )}
    </section>
  );
}
