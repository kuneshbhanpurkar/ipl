/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ipl: {
          dark: '#0f172a', // Dark blue background
          card: '#1e293b', // Slightly lighter blue for glassmorphism
          primary: '#8b5cf6', // Electric purple accent
          accent: '#06b6d4', // Cyan accent
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
