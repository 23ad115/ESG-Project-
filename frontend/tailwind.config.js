/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        studio: {
          paper: "#F5F1E8",
          surface: "#FFFEFA",
          ink: "#292A25",
          rust: "#B45335",
          olive: "#68764F",
          ochre: "#A97924",
        },
      },
    },
  },
  plugins: [],
};
