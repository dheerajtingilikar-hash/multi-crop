import React from "react";

const colors = ["#34D399", "#60A5FA", "#FBBF24"]; // Green, Blue, Yellow

export default function ResultCard({ result, top3 }) {
  if (!result) return null;

  return (
    <div
      id="result-card"
      className="mt-6 mx-auto w-3/4 max-w-md text-left p-4 bg-white rounded-lg shadow-md"
    >
      <h2 className="text-xl font-bold mb-4">🌱 Predicted Crop: {result}</h2>

      {top3.length > 0 && (
        <div className="space-y-3">
          {top3.map((t, i) => (
            <div
              key={i}
              className="relative"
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
