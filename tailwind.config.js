/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDark: '#0c0c0c',
        royal: {
          950: '#030712',
          900: '#060d24',
          800: '#0a1538',
          700: '#0e1f52',
          600: '#142a70',
          500: '#1d3b98',
          400: '#2a52cb',
          300: '#4871e8',
          200: '#8ba6f7',
        },
        gold: {
          50: '#fffbf0',
          100: '#fef5d6',
          200: '#fde9ad',
          300: '#fbd77a',
          400: '#f7bf44',
          500: '#dfa21a',
          600: '#c08012',
          700: '#995c10',
          DEFAULT: '#d4af37',
          light: '#f7d774',
          dark: '#aa8210',
          metallic: '#e6ca65'
        }
      },
      fontFamily: {
        cursive: ['"Dancing Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        serif: ['"Cinzel"', 'serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.35)',
        'gold-glow-lg': '0 0 50px rgba(212, 175, 55, 0.5)',
        'royal-glow': '0 0 35px rgba(30, 64, 175, 0.4)',
        'royal-gold': '0 10px 40px -10px rgba(212, 175, 55, 0.25), 0 0 20px rgba(29, 59, 152, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
