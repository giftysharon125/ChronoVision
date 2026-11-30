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
          teal: '#0d9488',   // teal-600
          cyan: '#0891b2',   // cyan-600
          blue: '#0284c7',   // sky-600
          warning: '#d97706',
          danger: '#dc2626',
          success: '#059669'
        }
      }
    },
  },
  plugins: [],
}
