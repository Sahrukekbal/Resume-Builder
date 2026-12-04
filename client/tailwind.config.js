/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: '#2DD4BF',         // Primary Teal
          tealHover: '#14B8A6',
          tealLight: '#F0FDFA',
          tealDark: '#0D9488',
          navy: '#14264B',         // Deep Navy
          navyDark: '#0B1528',
          navyLight: '#1E3A8A',
          bg: '#F8FAFC',           // Background
          text: '#172554',         // Main Text
          muted: '#64748B',
          card: '#FFFFFF',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(20, 38, 75, 0.05)',
        'soft-md': '0 8px 24px -4px rgba(20, 38, 75, 0.08)',
        'soft-lg': '0 16px 40px -8px rgba(20, 38, 75, 0.12)',
        'soft-xl': '0 24px 60px -12px rgba(20, 38, 75, 0.16)',
        'teal-glow': '0 0 25px -3px rgba(45, 212, 191, 0.35)',
        'navy-glow': '0 12px 30px -5px rgba(20, 38, 75, 0.25)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        }
      },
      animation: {
        'float-slow': 'float 5s ease-in-out infinite',
        'float-reverse': 'float 6s ease-in-out infinite reverse',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
