import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import DiseaseDetection from "./pages/DiseaseDetection";
import Weather from "./pages/Weather";
import FarmRecords from "./pages/FarmRecords";
import "./index.css";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
        {/* Navbar */}
        <Navbar />

        {/* Page content */}
        <main className="flex-grow p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/disease" element={<DiseaseDetection />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/records" element={<FarmRecords />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}
