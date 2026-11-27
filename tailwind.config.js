/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          50:  '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        brand: {
          50:  '#fff4ee',
          100: '#ffe6d3',
          200: '#ffc9a0',
          300: '#ffa06b',
          400: '#ff7733',
          500: '#f95e00',
          600: '#e04d00',
          700: '#b83d00',
          800: '#8f3000',
          900: '#6b2400',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px 0 rgba(0,0,0,0.07)',
        cardHover: '0 8px 30px 0 rgba(249,115,22,0.15)',
        orange: '0 4px 20px 0 rgba(249,115,22,0.3)',
      },
    },
  },
  plugins: [],
}
