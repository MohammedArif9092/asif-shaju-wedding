/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          primary: '#511E30',
          deep: '#391421',
          secondary: '#682B40',
        },
        ivory: {
          warm: '#FFF7E8',
          cream: '#F8EEDC',
        },
        gold: {
          antique: '#C49A50',
          champagne: '#DFC38B',
          deep: '#9A7432',
        },
        ink: {
          dark: '#40242A',
          light: '#FFF8EE',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        royal: ['"Cinzel"', '"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', '"Noto Naskh Arabic"', 'serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 35px -5px rgba(196, 154, 80, 0.42)',
        'gold-card': '0 22px 55px -18px rgba(57, 20, 33, 0.24), 0 0 0 1px rgba(196, 154, 80, 0.4)',
        'royal-deep': '0 30px 70px -20px rgba(57, 20, 33, 0.72)',
      },
      animation: {
        'shimmer': 'shimmer 3.6s linear infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3.2s ease-in-out infinite',
        'spin-slow': 'spin 36s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.04)' },
        },
      },
    },
  },
  plugins: [],
};
