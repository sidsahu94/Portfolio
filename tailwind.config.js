/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDark: '#070b14',
        ivory: '#f5f1e8',
        royal: {
          950: '#050a18',
          900: '#0a1636',
          800: '#0f2252',
          700: '#163173',
          600: '#1e4299',
          500: '#2d5bd1',
          400: '#5b87f5',
          300: '#8fb0ff',
        },
        gold: {
          DEFAULT: '#e2b94e',
          muted: '#b58d27',
          bright: '#f6d87d',
          subtle: '#8a6b1b',
        }
      },
      fontFamily: {
        cursive: ['"Dancing Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cinzel"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'glass': '0 12px 40px -12px rgba(3, 8, 24, 0.72), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
        'gold-glow': '0 8px 28px -6px rgba(226, 185, 78, 0.42)',
        'card-hover': '0 22px 48px -18px rgba(45, 91, 209, 0.35), 0 0 0 1px rgba(226, 185, 78, 0.45)',
      },
    },
  },
  plugins: [],
}
