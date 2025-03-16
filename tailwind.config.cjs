/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    colors: {
      primary: "#0D0D0D",
      lightGray: "#B0B0B0",
      bgSecondary:"#F2F5F8",
      bgPrimary:"#FEFFFE",
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Use your preferred sans-serif font
      },
    },
  },
  plugins: [require("flowbite/plugin")],
};
