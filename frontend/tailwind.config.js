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
        // Soothing Dribbble AI Dark Palette (graphite & warm charcoal)
        surface: {
          ground: '#18191b',    // Main canvas & app backdrop
          raised: '#212327',    // Floating docks & navigation bars
          overlay: '#282a30',   // Panels, inspector & palette
          card: '#31343b',      // Component cards & nodes
          hover: '#3c3f47',     // Interactive hover state
          border: 'rgba(255, 255, 255, 0.08)', // Soft organic border
          borderLight: 'rgba(255, 255, 255, 0.14)',
        },
        brand: {
          500: '#6366f1',       // Soft modern indigo
          600: '#4f46e5',
        },
        pill: {
          bg: 'rgba(255, 255, 255, 0.06)',
          border: 'rgba(255, 255, 255, 0.09)',
          text: '#d1d5db',
        },
        soothe: {
          emerald: '#34d399',
          amber: '#fbbf24',
          rose: '#f87171',
          sky: '#60a5fa',
          violet: '#a78bfa',
        }
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        float: '0 12px 36px -4px rgba(0, 0, 0, 0.5), 0 4px 12px -2px rgba(0, 0, 0, 0.3)',
        card: '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'monospace'],
      }
    },
  },
  plugins: [],
}
