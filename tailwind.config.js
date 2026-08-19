/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bl: {
          bg: '#fcfaf5',
          navy: '#161c47',
          indigo: '#5e53ff',
          green: '#22c55e',
          coral: '#ff7f50',
          yellow: '#f5d847',
          gray: '#f0f0f0'
        }
      }
    },
  },
  plugins: [],
}
