export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        aurora: {
          dark: '#080b14',
          surface: '#0d1224',
          card: '#11172e',
        },
        carbon: {
          950: '#080b14',
          900: '#0c1020',
          850: '#10172e',
          800: '#16203f',
          700: '#232f57',
          600: '#334175',
          400: '#818cf8',
          200: '#c7d2fe',
          50: '#f8fafc',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
