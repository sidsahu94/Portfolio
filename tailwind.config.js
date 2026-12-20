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
        royal: {
          950: '#060c1d',
          900: '#09132e',
          800: '#0d1c45',
          700: '#12275e',
          600: '#18347a',
          500: '#21449e',
          400: '#355cc2',
        },
        gold: {
          DEFAULT: '#c9a227',
          muted: '#9e7f1c',
          bright: '#d9b648',
          subtle: '#7a6216',
        }
      },
      fontFamily: {
        cursive: ['"Dancing Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cinzel"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
