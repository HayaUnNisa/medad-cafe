/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        espresso: {
          50: "#f7f4f1",
          100: "#ece4dc",
          200: "#d8c5b3",
          300: "#c0a284",
          400: "#a67e5e",
          500: "#8a6244",
          600: "#6f4d36",
          700: "#563b2a",
          800: "#3d2a1e",
          900: "#241811",
          950: "#160e0a",
        },
        pine: {
          50: "#f2f6f4",
          100: "#dfe9e4",
          200: "#b9cec3",
          300: "#8fae9d",
          400: "#5f8871",
          500: "#3f6a53",
          600: "#2f5340",
          700: "#264334",
          800: "#1c3327",
          900: "#13241b",
        },
        sand: {
          50: "#fbf9f6",
          100: "#f4efe7",
          200: "#e8dccb",
          300: "#dac6a8",
        },
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'Jost'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
