/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        pastelblue: '#cfe8ff',
        pastelgreen: '#dff7ea',
        pastelcream: '#fff7e6',
        softblue: '#6fa8dc'
      }
    },
  },
  plugins: [],
}
