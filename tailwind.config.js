/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce6f5',
          200: '#b8cced',
          300: '#8aa8db',
          400: '#5d84c6',
          500: '#3d67a8',
          600: '#2e538c',
          700: '#264270',
          800: '#1d3355',
          900: '#16263f',
          950: '#0b1526',
        },
        crimson: {
          50: '#fdf2f3',
          100: '#fce2e5',
          200: '#f7c6cb',
          300: '#ef9aa3',
          400: '#e36371',
          500: '#d43d4f',
          600: '#c02639',
          700: '#a11c2d',
          800: '#871b2b',
          900: '#731d2a',
        },
        gold: {
          50: '#fdf9ed',
          100: '#faf0d1',
          200: '#f4e0a3',
          300: '#edca6e',
          400: '#e5b23e',
          500: '#d99c22',
          600: '#bf7919',
          700: '#9a591a',
          800: '#7d471c',
          900: '#683b1b',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Arial Black"', 'sans-serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
