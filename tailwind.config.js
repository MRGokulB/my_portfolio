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
        background: '#090a0f',
        surface: '#12131a',
        'surface-elevated': '#181924',
        primary: '#f8fafc',
        secondary: '#94a3b8',
        muted: '#64748b',
        accent: {
          DEFAULT: '#ffc928',
          hover: '#eab308',
          glow: 'rgba(255, 201, 40, 0.35)',
        },
        'accent-emerald': '#39ff88',
        'accent-cobalt': '#38bdf8',
        'accent-gold': '#ffc928',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.06)',
        'accent': '0 12px 28px -6px rgba(255, 59, 48, 0.35)',
        'card-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.08)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
