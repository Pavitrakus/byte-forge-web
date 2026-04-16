/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#030303',
        surface: '#0A0A0A',
        primary: '#F2F2F2',
        muted: '#555555',
        accent: '#00FF41', // Pure terminal green for minimal micro-accents
      },
      fontFamily: {
        playfair: ['Playfair', 'serif'],
        mono: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
