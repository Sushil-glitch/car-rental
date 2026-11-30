/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary, #0F4C81)',
          hover: 'var(--color-primary-hover, #0B3A63)',
        },
        secondary: '#1AA6B7',
        accent: '#F4A261',
        success: '#2ECC71',
        danger: '#E63946',
        bgLight: '#F8FAFC',
        cardBg: '#FFFFFF',
        darkText: '#1F2937',
        gray: {
          DEFAULT: '#6B7280',
        },
        borderClr: '#E5E7EB',
        footerBg: '#0D1B2A',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, var(--color-primary, #0F4C81), #1AA6B7)',
        'brand-gradient-soft': 'linear-gradient(135deg, var(--color-primary, #0F4C81), rgba(26,166,183,0.85))',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(15, 76, 129, 0.18)',
        card: '0 4px 20px rgba(15, 23, 42, 0.06)',
        lift: '0 20px 40px -15px rgba(15, 76, 129, 0.35)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        dash: {
          to: { strokeDashoffset: '-1000' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        dash: 'dash 40s linear infinite',
      },
    },
  },
  plugins: [],
}
