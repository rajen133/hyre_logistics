/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    colors: {
      primary: "#090F35",
      secondary: "#FFDE15",
      tGreen: "#1fAA59",
      tRed: "#FF0000",
      tBlack: "#0D0D0D",
      tBlue: "#1B98F5",
      tGray: "#758283",
      tLightGray: "#CAD5E2",
    },
    fontFamily:{
      "displayBold":['Montserrat-bold'],
      "displaySemiBold":['Montserrat-SemiBold']
    },
    extend: {},
  },
  plugins: [require("flowbite/plugin")],
};
