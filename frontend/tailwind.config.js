/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forensic: {
          dark: '#0a0d14',
          card: '#0f172a',
          cardLight: '#1e293b',
          border: '#334155',
          accent: '#0d9488', // teal-600
          teal: '#14b8a6',   // teal-500
          cyan: '#06b6d4',   // cyan-500
          blue: '#38bdf8',   // sky-400
          warning: '#f59e0b',
          danger: '#ef4444',
          success: '#10b981'
        }
      }
    },
  },
  plugins: [],
}
