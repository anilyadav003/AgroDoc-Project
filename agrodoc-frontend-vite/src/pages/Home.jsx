import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-green-50 via-green-100 to-emerald-100 px-4">
      {/* Hero Section */}
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-700 via-emerald-600 to-lime-600 mb-6 animate-fadeIn">
        🌿 Welcome to AgroDoc
      </h1>

      <p className="max-w-2xl text-gray-700 text-lg sm:text-xl leading-relaxed mb-10">
        Empowering farmers with <span className="text-green-700 font-semibold">AI-driven solutions </span> 
        for crop disease detection, weather insights, and smart farming decisions.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-5">
        <Link
          to="/disease"
          className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white text-lg font-medium rounded-full shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
        >
          🌱 Detect Disease
        </Link>
        <Link
          to="/weather"
          className="px-8 py-3 bg-white border-2 border-green-600 text-green-700 hover:bg-green-50 text-lg font-medium rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
        >
          ☀️ Check Weather
        </Link>
      </div>

      {/* Illustration / Image (optional placeholder for now) */}
      <div className="mt-16">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4246/4246929.png"
          alt="AgroDoc Farming"
          className="w-64 sm:w-80 md:w-96 drop-shadow-lg hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Footer tag */}
     
    </div>
  );
}
