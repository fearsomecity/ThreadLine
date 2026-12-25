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
        // Matte Black & Signature Crimson Red Palette
        chatgpt: {
          black: '#0d0d0d',       // Deep matte black layout base & toolbars
          sidebar: '#171717',    // Sleek matte sidebar & header
          main: '#212121',       // Distinctive canvas workspace
          card: '#2a2a2a',       // Elevated panels, cards & tool docks
          hover: '#383838',      // Interactive hover
          elevated: '#424242',   // Secondary elevated
          green: '#e11d48',      // Replaced green with Signature Crimson Red
          greenHover: '#be123c', // Darker crimson for hover
          greenSubtle: 'rgba(225, 29, 72, 0.15)', // Soft crimson pill
          greenBorder: 'rgba(225, 29, 72, 0.35)', // Crisp crimson border
          red: '#e11d48',        // Signature Red
          redHover: '#be123c',
          border: 'rgba(255, 255, 255, 0.1)',     // Clean subtle borders
          borderSubtle: 'rgba(255, 255, 255, 0.06)',
          text: '#ececec',       // Primary crisp text
          muted: '#b4b4b4',      // Secondary text
          dimmed: '#737373',     // Tertiary/placeholder text
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        chatgpt: '0 8px 24px rgba(0, 0, 0, 0.35)',
        pill: '0 2px 8px rgba(0, 0, 0, 0.25)',
      },
      fontFamily: {
        display: [
          '"Geist"',
          '"Inter"',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          '"Inter"',
          '"Geist"',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"Geist Mono"',
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      }
    },
  },
  plugins: [],
}
