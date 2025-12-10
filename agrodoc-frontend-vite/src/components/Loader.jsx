import React from "react";

export default function Loader({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      {/* Spinner */}
      <div className="relative w-14 h-14">
        <div className="absolute w-full h-full border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute top-1 left-1 right-1 bottom-1 border-4 border-green-300 border-b-transparent rounded-full animate-pulse"></div>
      </div>

      {/* Message */}
      <p className="mt-4 text-gray-600 text-lg font-medium animate-pulse">
        {message}
      </p>
    </div>
  );
}
