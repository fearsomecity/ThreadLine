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
        // Authentic ChatGPT Matte Black & Charcoal System
        chatgpt: {
          main: '#212121',       // ChatGPT central canvas / main workspace
          sidebar: '#171717',    // ChatGPT dark matte sidebar / topbar
          card: '#2f2f2f',       // ChatGPT floating cards & message bubbles
          hover: '#383838',      // Hover state
          elevated: '#424242',   // Secondary elevated elements
          border: 'rgba(255, 255, 255, 0.1)', // Clean subtle borders
          borderSubtle: 'rgba(255, 255, 255, 0.06)',
          text: '#ececec',       // Primary crisp white/off-white text
          muted: '#b4b4b4',      // Secondary text
          dimmed: '#737373',     // Tertiary/placeholder text
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        'full': '9999px',
      },
      boxShadow: {
        chatgpt: '0 8px 24px rgba(0, 0, 0, 0.35)',
        pill: '0 2px 8px rgba(0, 0, 0, 0.25)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'monospace'],
      }
    },
  },
  plugins: [],
}
