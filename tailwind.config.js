/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#32B9E8',
        red: {
          900: '#c9223a',
          700: '#D72638',
        },
        secondary: '#0A3B5F',
        blue: {
          50: '#EAF8FD',
          100: '#D8F0FA',
          200: '#B2E2F5',
          300: '#7BD1ED',
          400: '#4AC1E6',
          500: '#32B9E8',
          600: '#168EAD',
          700: '#0A3B5F',
          800: '#08324F',
          900: '#062B43',
        },
        accent: '#EA580C',
        amber: {
          600: '#d97706',
        },
        background: '#FFFFFF',
        text: '#333333',
        gray: {
          300: '#D1D5DB',
          600: '#4B5563',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
