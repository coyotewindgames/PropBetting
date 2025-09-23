/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gray: {
          900: '#1a1a1a',
          800: '#2a2a2a',
          700: '#3a3a3a',
          600: '#4a4a4a',
          500: '#6a6a6a',
          400: '#9a9a9a',
          300: '#cccccc',
          200: '#e5e5e5',
          100: '#f5f5f5',
        }
      }
    },
  },
  plugins: [],
}
