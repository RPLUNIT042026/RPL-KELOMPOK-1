/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          bg: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
          indigo: '#4F46E5',
          emerald: '#10B981',
        },
        neo: {
          bg: '#FFFDF7',
          ink: '#0F172A',
          primary: '#8B5CF6',
          mint: '#34D399',
          yellow: '#FBBF24',
          coral: '#FB7185',
          sky: '#38BDF8',
        },
      },
      boxShadow: {
        'neo-sm': '2px 2px 0px #0F172A',
        neo: '4px 4px 0px #0F172A',
        'neo-lg': '6px 6px 0px #0F172A',
      },
      borderWidth: {
        3: '3px',
      },
    },
  },
  plugins: [],
};
