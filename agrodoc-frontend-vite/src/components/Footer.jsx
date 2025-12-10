import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-700 to-green-800 text-white py-6 mt-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        {/* Left: Brand info */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h2 className="text-xl font-bold tracking-wide">🌾 AgroDoc</h2>
          <p className="text-sm text-gray-200 mt-1">
            AI-Powered Crop Disease Detection & Farmer Advisory Platform
          </p>
        </div>

        {/* Center: Navigation Links */}
        <div className="flex space-x-6 text-sm">
          <a
            href="#about"
            className="hover:text-yellow-300 transition-colors"
          >
            About
          </a>
          <a
            href="#contact"
            className="hover:text-yellow-300 transition-colors"
          >
            Contact
          </a>
          <a
            href="#privacy"
            className="hover:text-yellow-300 transition-colors"
          >
            Privacy
          </a>
        </div>

        {/* Right: Social Links */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          {/* GitHub */}
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition-transform transform hover:scale-110"
            aria-label="GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.486 2 12.021c0 4.424 2.865 8.18 6.839 9.504.5.09.682-.217.682-.482
                0-.237-.009-.868-.014-1.703-2.782.605-3.37-1.343-3.37-1.343-.455-1.156-1.11-1.465-1.11-1.465-.908-.623.069-.61.069-.61
                1.004.07 1.532 1.034 1.532 1.034.892 1.534 2.341 1.091 2.912.835.091-.647.35-1.092.636-1.343-2.22-.253-4.555-1.116-4.555-4.965
                0-1.097.39-1.994 1.029-2.697-.104-.254-.446-1.273.098-2.653 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.845
                c.85.004 1.705.115 2.504.338 1.909-1.296 2.748-1.026 2.748-1.026.546 1.38.203 2.399.1 2.653.64.703
                1.028 1.6 1.028 2.697 0 3.858-2.337 4.709-4.565 4.958.36.311.681.921.681 1.856
                0 1.339-.012 2.419-.012 2.749 0 .267.18.576.688.478A10.016 10.016 0 0 0 22 12.02
                C22 6.486 17.523 2 12 2Z"
              />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition-transform transform hover:scale-110"
            aria-label="LinkedIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5C0 2.12 1.12 1 2.5 1S4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.83v2.17h.05c.53-1.01 1.83-2.07 3.77-2.07 4.03 0 4.78 2.65 4.78 6.1V24h-4v-7.6c0-1.81-.03-4.14-2.52-4.14-2.52 0-2.91 1.97-2.91 4v7.74h-4V8z" />
            </svg>
          </a>

          {/* Twitter (X) */}
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition-transform transform hover:scale-110"
            aria-label="Twitter"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M23.954 4.569c-.885.392-1.83.656-2.825.775 1.014-.611 1.794-1.574 2.163-2.724-.951.564-2.005.974-3.127 1.195C18.691 2.708 17.384 2 16 2c-2.735 0-4.948 2.213-4.948 4.948 0 .39.045.765.127 1.126-4.11-.205-7.76-2.175-10.2-5.165-.426.729-.667 1.578-.667 2.483 0 1.71.871 3.214 2.188 4.099-.807-.026-1.565-.247-2.23-.616v.062c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.316 0-.624-.03-.924-.086.625 1.956 2.444 3.381 4.6 3.42-1.685 1.319-3.808 2.106-6.115 2.106-.397 0-.788-.023-1.175-.068C2.282 21.29 4.982 22 7.91 22c8.962 0 13.868-7.422 13.868-13.868 0-.21-.004-.422-.014-.631.953-.686 1.78-1.545 2.434-2.532z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom line */}
      <div className="text-center text-sm text-gray-300 mt-6 border-t border-green-500 pt-3">
        © {new Date().getFullYear()} <span className="font-semibold">AgroDoc</span> — Empowering Farmers with AI 🌿
      </div>
    </footer>
  );
}
