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
        void: '#07080d',
        surface: {
          50: '#f8fafc',
          900: '#0c0e14',
          800: '#121622',
          700: '#1b2030',
        },
        accent: {
          cyan: '#06b6d4',
          indigo: '#6366f1',
          emerald: '#10b981',
          purple: '#a855f7',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        tech: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'radial-gradient-glow': 'radial-gradient(circle at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
