/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFC400',
          hover: '#E5B000',
        },
        secondary: '#111214',
        accent: '#FFC400',
        success: '#1E8E3E',
        danger: '#D93025',
        bgLight: '#FAF8F2',
        cardBg: '#FFFFFF',
        darkText: '#111214',
        gray: {
          DEFAULT: '#5F6368',
        },
        borderClr: '#E6E2D6',
        footerBg: '#111214',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(17, 18, 20, 0.14)',
        card: '0 4px 20px rgba(17, 18, 20, 0.06)',
        lift: '0 20px 40px -15px rgba(17, 18, 20, 0.22)',
      },
      borderRadius: {
        xl2: '1rem',
      },
    },
  },
  plugins: [],
};
