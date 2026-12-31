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
        ivory: '#ede9df',
        canvas: {
          50: '#F7F3EC',
          100: '#EAE3D8',
        },
        charcoal: {
          950: '#20201E',
          700: '#55524D',
        },
        oxide: {
          600: '#B84E35',
        },
        cobalt: {
          600: '#315D9B',
        },
        ochre: {
          500: '#C58B36',
        },
        moss: {
          600: '#65765B',
        },
        rose: {
          400: '#D68B83',
        },
        paper: '#FFFEFB',
        royal: {
          950: '#060c1d',
          900: '#09132e',
          800: '#0d1c45',
          700: '#163173',
          600: '#1e4299',
          500: '#355cc2',
        },
        gold: {
          DEFAULT: '#c9a227',
          muted: '#a6841c',
          bright: '#e6c252',
          subtle: '#7a6116',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cursive: ['"Dancing Script"', 'cursive'],
      },
    },
  },
  plugins: [],
};
