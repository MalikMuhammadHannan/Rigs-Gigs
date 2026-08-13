/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        zentry: ["zentry", "sans-serif"],
        general: ["general", "sans-serif"],
        "circular-web": ["circular-web", "sans-serif"],
        "robert-medium": ["robert-medium", "sans-serif"],
        "robert-regular": ["robert-regular", "sans-serif"],
      },
      colors: {
        yellow: {
          50: "#FFF9E5",
          100: "#FFF0B8",
          200: "#FFE066",
          300: "#FFD200",
          400: "#E6B800",
          500: "#A87F00",
        },
        blue: {
          50: "#EEF0FF",
          75: "#E4E7FC",
          100: "#DADEFC",
          200: "#0B0A1F",
          300: "#4FB7DD",
        },
        violet: {
          300: "#7B3FE4",
        },
      },
    },
  },
  plugins: [],
};
