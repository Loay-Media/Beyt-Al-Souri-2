/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'syrian-orange': {
          light: '#FF9F43',
          DEFAULT: '#E67E22',
          dark: '#D35400',
        },
        'syrian-cream': {
          light: '#FFFFFF',
          DEFAULT: '#FDF5E6',
          dark: '#F5DEB3',
        },
        'syrian-gold': {
          light: '#FFD700',
          DEFAULT: '#D4AF37',
          dark: '#B8860B',
        },
        'syrian-dark': {
          DEFAULT: '#1A1A1A',
          lighter: '#2D2D2D',
        }
      },
      fontFamily: {
        'arabic': ['Noto Sans Arabic', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
