import React, { useState } from "react";

export default function DiseaseDetection() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const API_URL = "http://127.0.0.1:8000/predict";

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const analyzeImage = async () => {
    if (!image) return alert("Please upload an image");

    setLoading(true);

    const formData = new FormData();
    formData.append("file", image);

    const res = await fetch(API_URL, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold text-green-700 mb-8">🧬 Crop Disease Detection</h1>

      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md text-center">
        <label className="block border-2 border-dashed border-green-400 p-10 rounded-xl cursor-pointer">
          {preview ? (
            <img src={preview} className="rounded-lg shadow-md max-h-64 mx-auto" alt="" />
          ) : (
            <p className="text-gray-600">📸 Click to upload leaf image</p>
          )}
          <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
        </label>

        <button
          onClick={analyzeImage}
          disabled={loading}
          className="mt-4 w-full py-3 bg-green-600 text-white rounded-lg font-semibold"
        >
          {loading ? "Analyzing..." : "🔍 Analyze"}
        </button>
      </div>

      {result && (
        <div className="mt-6 bg-white shadow-md p-6 rounded-xl w-full max-w-md">
          <h2 className="text-2xl font-bold text-green-700 text-center">Disease Report</h2>

          <p className="text-xl mt-3 font-semibold text-center">
            {result.details.disease}
          </p>

          <p className="mt-2">
            <strong>Fertilizer:</strong> {result.details.fertilizer}
          </p>

          <p className="mt-1">
            <strong>Dosage:</strong> {result.details.dosage}
          </p>

          <p className="mt-1">
            <strong>Solution:</strong> {result.details.solution}
          </p>

          <p className="mt-1">
            <strong>Prevention:</strong> {result.details.prevention}
          </p>
        </div>
      )}
    </div>
  );
}
