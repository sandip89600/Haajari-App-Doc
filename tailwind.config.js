/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F97316',
          orangeDark: '#EA580C',
          orangeLight: '#FED7AA',
          navy: '#0F172A',
          navyDark: '#1E293B',
          navyDeep: '#0B1120',
          grayLight: '#F1F5F9',
          grayBg: '#F8FAFC',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 24px -4px rgba(15, 23, 42, 0.08), 0 2px 12px -2px rgba(249, 115, 22, 0.06)',
        'premium-hover': '0 16px 36px -6px rgba(15, 23, 42, 0.14), 0 6px 20px -4px rgba(249, 115, 22, 0.12)',
        'premium-dark': '0 6px 24px -4px rgba(0, 0, 0, 0.45), 0 2px 12px -2px rgba(249, 115, 22, 0.08)',
        'premium-dark-hover': '0 16px 36px -6px rgba(0, 0, 0, 0.65), 0 6px 20px -4px rgba(249, 115, 22, 0.14)',
      }
    },
  },
  plugins: [],
}
