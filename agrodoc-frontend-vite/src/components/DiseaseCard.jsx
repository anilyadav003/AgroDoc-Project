import React from "react";

export default function DiseaseCard({ disease, solution, prevention, confidence }) {
  return (
    <div className="relative bg-white rounded-2xl shadow-lg border border-green-100 p-6 w-full sm:w-[90%] md:w-[70%] lg:w-[50%] mx-auto hover:shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-1">
      {/* Header: Disease name */}
      <h2 className="text-2xl md:text-3xl font-extrabold text-green-700 mb-3 text-center">
        {disease || "Unknown Disease"}
      </h2>

      {/* Optional Confidence Meter */}
      {confidence && (
        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-600 h-3 rounded-full transition-all duration-700"
              style={{ width: `${confidence}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-1 text-right">
            Confidence: <span className="font-semibold">{confidence}%</span>
          </p>
        </div>
      )}

      {/* Body: Details */}
      <div className="space-y-3 text-gray-700 leading-relaxed">
        <p>
          <span className="font-semibold text-green-700">💡 Solution:</span>{" "}
          {solution || "No specific solution available yet."}
        </p>
        <p>
          <span className="font-semibold text-green-700">🛡 Prevention:</span>{" "}
          {prevention || "No preventive measures found."}
        </p>
      </div>

      {/* Footer / Tag */}
      <div className="absolute -top-3 -right-3 bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
        AgroDoc AI
      </div>
    </div>
  );
}
