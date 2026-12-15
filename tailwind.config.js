/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        pride: {
          100: '#EFEBFD',
          300: '#C0B0F4',
          400: '#9A80EE',
          500: '#6F35C9',
          600: '#5C2AAA',
          700: '#481F86',
          900: '#1A0A36',
        },
        sloth: {
          100: '#FFFFFF',
          200: '#F4F6F9',
          300: '#E4E8EE',
          400: '#CDD5DF',
          500: '#9AA6B5',
          600: '#707D8E',
          700: '#556272',
          800: '#333E4C',
          900: '#0F172A',
          950: '#090E1A',
        },
        greed: {
          100: '#FEF9E6',
          400: '#F6C143',
          500: '#E5A91D',
          700: '#9B700B',
        },
        wrath: {
          100: '#FDE8E8',
          400: '#E85A5A',
          500: '#D62828',
          700: '#8A1523',
        },
        envy: {
          100: '#DCFCE7',
          300: '#86EFAC',
          500: '#16A34A',
          700: '#15803D',
        },
      },
    },
  },
  plugins: [],
}
