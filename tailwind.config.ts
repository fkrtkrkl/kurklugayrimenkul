import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        serif: ['Playfair Display', ...defaultTheme.fontFamily.serif],
      },
      colors: {
        // Primary: Deep Navy Blue
        primary: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#1a3c6e',
          700: '#0f2d5a',
          800: '#0a1f40',
          900: '#06122a',
          950: '#030b1a',
          DEFAULT: '#0f2d5a',
        },
        // Secondary: Gold
        secondary: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#c9a84c',
          600: '#b8962e',
          700: '#9a7a1e',
          800: '#7c6018',
          900: '#5c4510',
          DEFAULT: '#c9a84c',
        },
        // Navy shades
        navy: {
          50:  '#f0f4ff',
          100: '#dde6f5',
          200: '#becceb',
          300: '#8fafd9',
          400: '#5b8ec4',
          500: '#3570ab',
          600: '#1e5490',
          700: '#0f2d5a',
          800: '#0a1f40',
          900: '#061228',
          DEFAULT: '#0f2d5a',
        },
        // Gold shades
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fce68a',
          300: '#fcd04f',
          400: '#f8b820',
          500: '#c9a84c',
          600: '#b8962e',
          700: '#9a7a1e',
          800: '#7c6018',
          900: '#5c4510',
          DEFAULT: '#c9a84c',
        },
      },
      backgroundImage: {
        'gradient-navy': 'linear-gradient(135deg, #0a1f40 0%, #0f2d5a 50%, #1a3c6e 100%)',
        'gradient-gold': 'linear-gradient(135deg, #c9a84c 0%, #f8b820 100%)',
        'gradient-hero': 'linear-gradient(to bottom right, rgba(10,31,64,0.85) 0%, rgba(15,45,90,0.75) 100%)',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(10,31,64,0.10)',
        'card-hover': '0 12px 40px rgba(10,31,64,0.18)',
        'gold': '0 4px 20px rgba(201,168,76,0.25)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.5s ease-out both',
        'slide-right': 'slideRight 0.5s ease-out both',
        'slide-left': 'slideLeft 0.5s ease-out both',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config
