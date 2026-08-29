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
        gold: {
          50: '#fbf8ea',
          100: '#f5efc7',
          200: '#ebde91',
          300: '#dec656',
          400: '#D4AF37',
          500: '#b9942a',
          600: '#9b7620',
          700: '#7c591b',
          800: '#68481c',
          900: '#583c1c',
        },
        dark: {
          950: '#070707',
          900: '#0f0f0f',
          850: '#141414',
          800: '#1c1c1c',
          700: '#282828',
          600: '#383838',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
