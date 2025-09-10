/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1b1b1b",
        cream: "#f8f6f1",
        fern: "#0f3b33",
        sky: "#b5cff1",
        slatey: "#7d8c8c",
        plum: "#3a1b2e"
      }
    },
    fontFamily: {
      sans: ['ui-sans-serif','system-ui','Segoe UI','Roboto','Helvetica','Arial','Apple Color Emoji','Segoe UI Emoji']
    }
  },
  plugins: [],
}