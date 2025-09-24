/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f3ff',
          100: '#e0e7ff',
          500: 'hsl(240, 85%, 45%)',
          600: 'hsl(240, 85%, 40%)',
          700: 'hsl(240, 85%, 35%)',
        },
        accent: {
          500: 'hsl(340, 80%, 55%)',
          600: 'hsl(340, 80%, 50%)',
        },
        success: {
          500: 'hsl(140, 60%, 40%)',
        },
        warning: {
          500: 'hsl(35, 80%, 50%)',
        },
        surface: 'hsl(0, 0%, 100%)',
        background: 'hsl(220, 15%, 98%)',
        'text-primary': 'hsl(220, 15%, 15%)',
        'text-secondary': 'hsl(220, 15%, 35%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        'xxl': '48px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 15%, 10%, 0.12)',
        'modal': '0 12px 36px hsla(220, 15%, 10%, 0.18)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}