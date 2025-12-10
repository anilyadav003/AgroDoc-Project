/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // ✅ includes all components & pages
  ],
  theme: {
    extend: {
      colors: {
        agrogreen: "#16a34a",
        agrolight: "#bbf7d0",
        agrodark: "#14532d",
        agroaccent: "#facc15",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
