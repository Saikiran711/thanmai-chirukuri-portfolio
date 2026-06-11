/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne','sans-serif'],
        body: ['Inter','sans-serif'],
        mono: ['JetBrains Mono','monospace'],
      },
      colors: {
        ink: '#03050e',
        surface: '#080c1a',
        card: '#0c1123',
        border: 'rgba(139,168,255,0.1)',
        teal: { DEFAULT: '#2dd4bf', dim: 'rgba(45,212,191,0.15)' },
        violet: { DEFAULT: '#818cf8', dim: 'rgba(129,140,248,0.15)' },
        sky: { DEFAULT: '#38bdf8', dim: 'rgba(56,189,248,0.15)' },
      },
      screens: { '3xl': '1920px' },
    },
  },
  plugins: [],
}
