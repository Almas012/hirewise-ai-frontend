// c:\Users\almas\OneDrive\Desktop\hirewise-ai-frontend\tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          dark: 'var(--color-primary-dark)',
          DEFAULT: 'var(--color-primary)',
          soft: 'var(--color-primary-soft)',
        },
        bg: {
          main: 'var(--color-bg-main)',
          section: 'var(--color-bg-section)',
          card: 'var(--color-bg-card)',
        },
        text: {
          heading: 'var(--color-text-heading)',
          body: 'var(--color-text-body)',
          muted: 'var(--color-text-muted)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
        },
        accent: {
          success: 'var(--color-success)',
          icon: 'var(--color-icon-bg)',
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
