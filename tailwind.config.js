/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'cyber-black': '#071427',
        'electric-blue': '#0ea5ff'
      }
    },
  },
  plugins: [],
}

