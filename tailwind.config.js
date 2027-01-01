/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ruby: {
          DEFAULT: '#801B35',
          deep: '#4C1025',
          error: '#BD3C4B',
        },
        gold: {
          DEFAULT: '#C9A34E',
          champagne: '#E3C982',
        },
        sapphire: {
          DEFAULT: '#193B70',
          deep: '#101E3B',
        },
        ivory: '#F5F0E8',
        paper: '#FFFCF7',
        ink: '#17151A',
        graphite: '#29262D',
        stone: '#AAA29A',
        warmgrey: '#77716F',
        emeraldok: '#27866C',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        cursive: ['"Dancing Script"', 'cursive'],
      },
    },
  },
  plugins: [],
};
