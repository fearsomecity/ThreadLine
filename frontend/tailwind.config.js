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
        // Authentic ChatGPT Matte Black & Signature Emerald Palette
        chatgpt: {
          black: '#0d0d0d',       // Deep matte black layout base & toolbars
          sidebar: '#171717',    // Sleek matte sidebar & header
          main: '#212121',       // Distinctive canvas workspace
          card: '#2a2a2a',       // Elevated panels, cards & tool docks
          hover: '#383838',      // Interactive hover
          elevated: '#424242',   // Secondary elevated
          green: '#10a37f',      // Iconic OpenAI / ChatGPT Emerald Green
          greenHover: '#0e8c6d', // Darker emerald for hover
          greenSubtle: 'rgba(16, 163, 127, 0.15)', // Soft green glow / pill
          greenBorder: 'rgba(16, 163, 127, 0.35)', // Crisp green border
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
