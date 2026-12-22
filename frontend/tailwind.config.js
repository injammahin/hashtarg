export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: '#E07000', light: '#F59A1B', dark: '#B85A00' }, ink: '#0A0A0A' },
      fontFamily: { display: ['"Syne"', 'sans-serif'], sans: ['"Inter"', 'sans-serif'] },
    },
  },
  plugins: [],
}
