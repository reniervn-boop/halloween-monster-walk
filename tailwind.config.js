/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        halloween: {
          black: '#0a0a0f',
          card: '#12121e',
          orange: '#ff6b00',
          'orange-light': '#ff8c42',
          purple: '#7b2d8b',
          'purple-light': '#b44fd4',
          red: '#cc0000',
          green: '#39ff14',
        },
      },
      fontFamily: {
        creepster: ['Creepster', 'cursive'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        flicker: 'flicker 2s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
      },
      keyframes: {
        flicker: {
          '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': { opacity: '1' },
          '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': { opacity: '0.4' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        orange: '0 0 20px rgba(255, 107, 0, 0.5)',
        'orange-lg': '0 0 40px rgba(255, 107, 0, 0.4)',
        purple: '0 0 20px rgba(123, 45, 139, 0.5)',
        green: '0 0 20px rgba(57, 255, 20, 0.5)',
      },
    },
  },
  plugins: [],
};
