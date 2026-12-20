/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        forest: {
          deep: '#07140f',
          emerald: '#103528',
          moss: '#1f4f3c',
        },
        gold: {
          soft: '#f5d89a',
          warm: '#e9b85c',
        },
        dress: {
          amber: '#f59e0b',
          yellow: '#fbbf24',
          orange: '#f97316',
        },
      },
    },
  },
  plugins: [],
};
