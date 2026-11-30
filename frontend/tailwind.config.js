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
        drone: {
          bg: '#05070b',          // Deep obsidian cockpit background
          card: '#0b0f17',        // Tactical dark panel
          panel: '#101622',       // Frosted telemetry surface
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(0, 245, 212, 0.35)',
          cyan: '#00f5d4',        // High-contrast radar cyan / mint
          teal: '#06b6d4',        // Telemetry sky cyan
          green: '#00ff88',       // Cyber signal green
          emerald: '#10b981',
          amber: '#ffb703',       // Telemetry / caution amber
          red: '#ff3366',         // Recording / violation beacon
          muted: '#5a6578',       // Subdued technical telemetry text
          light: '#e2e8f0',       // High-readability sensor readout
        }
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'hud-cyan': '0 0 25px rgba(0, 245, 212, 0.2)',
        'hud-green': '0 0 25px rgba(0, 255, 136, 0.2)',
        'hud-amber': '0 0 25px rgba(255, 183, 3, 0.2)',
        'hud-card': '0 4px 20px rgba(0, 0, 0, 0.6)',
      }
    },
  },
  plugins: [],
}
