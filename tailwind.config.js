/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        leaf: { 50: '#EEF7F0', 100: '#D9EEDF', 600: '#1F8A4C', 700: '#17663A', 800: '#124F2E', 900: '#0F3D24' },
        yolk: { 300: '#FFD66B', 400: '#FFC53D', 500: '#F5A400' },
        comb: { 500: '#E4472B', 600: '#C93A20' },
        mist: '#F4F8F1',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      keyframes: { pop: { '0%': { opacity: 0, transform: 'translateY(18px) scale(.92)' }, '100%': { opacity: 1, transform: 'none' } } },
      animation: { pop: 'pop .8s cubic-bezier(.2,.8,.2,1) both' },
    },
  },
  plugins: [],
};
