import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cafe-brown': {
          50: '#f5f0eb',
          100: '#e8ddd4',
          200: '#d4c0b0',
          300: '#bfa088',
          400: '#a67f5e',
          500: '#8b5e3c',
          600: '#6f4730',
          700: '#5a3a2a',
          800: '#4a3024',
          900: '#3d2820',
        },
        'cafe-cream': {
          50: '#fefdfb',
          100: '#fdf8f3',
          200: '#f9f1e7',
          300: '#f4e6d5',
          400: '#edd6bc',
          500: '#e5c4a1',
        },
        'cafe-black': {
          50: '#f5f4f3',
          100: '#e8e6e3',
          200: '#d4d0c9',
          300: '#b8b1a5',
          400: '#9a8f7f',
          500: '#7d6d5d',
          600: '#635244',
          700: '#4f4036',
          800: '#41342e',
          900: '#362b26',
          950: '#1a1512',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
