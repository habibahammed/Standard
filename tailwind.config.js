/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        espresso: {
          DEFAULT: '#1B140F',
          light: '#241B14',
          rim: '#3A2A1D',
        },
        cream: {
          DEFAULT: '#F4EEE2',
          soft: '#EAE1CF',
        },
        ember: {
          DEFAULT: '#D2662F',
          dark: '#A84E24',
          light: '#E88C52',
        },
        gold: '#C79A3E',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Work Sans"', 'sans-serif'],
      },
      keyframes: {
        steam: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0' },
          '15%': { opacity: '0.35' },
          '50%': { transform: 'translateY(-30px) scaleX(1.4)', opacity: '0.25' },
          '100%': { transform: 'translateY(-70px) scaleX(1.8)', opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        ringPulse: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        steam1: 'steam 4s ease-in-out infinite',
        steam2: 'steam 4s ease-in-out infinite 1.3s',
        steam3: 'steam 4s ease-in-out infinite 2.6s',
        fadeUp: 'fadeUp 0.7s ease-out both',
        ringPulse: 'ringPulse 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
