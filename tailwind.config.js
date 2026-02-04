/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'move-left': 'move-left 20s linear infinite',
        'scrollfast': 'scrollfast 6s linear infinite',
        'pulse': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        'move-left': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scrollfast: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animationDelay: {
        '2000': '2000ms',
      }
    },
  },
  plugins: [],
}