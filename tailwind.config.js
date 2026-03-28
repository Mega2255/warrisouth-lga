/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Barlow"', 'sans-serif'],
        condensed: ['"Barlow Condensed"', 'sans-serif'],
      },
      colors: {
        forest: {
          50: '#f0f9f4',
          100: '#dcf0e5',
          200: '#bbe1cd',
          300: '#8acaab',
          400: '#55ab84',
          500: '#318f65',
          600: '#1f7350',
          700: '#1a5c40',
          800: '#174a35',
          900: '#133d2c',
          950: '#0a2219',
        },
        gold: {
          300: '#f5d078',
          400: '#efc04a',
          500: '#d4a017',
          600: '#b8870f',
          700: '#956c0b',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'counter': 'counter 2s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
