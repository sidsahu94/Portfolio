/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          50: '#F3F0E8',
          100: '#EAE5DA',
        },
        ink: '#171817',
        stone: '#DAD5CA',
        cobalt: '#315C9B',
        vermilion: '#D65A3B',
        brass: '#C6A64B',
        paper: '#FFFEFB',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        cursive: ['"Dancing Script"', 'cursive'],
      },
    },
  },
  plugins: [],
};
