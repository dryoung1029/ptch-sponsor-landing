/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1E3A5F',
          dark: '#0F2438',
          darker: '#081525',
        },
        sky: {
          DEFAULT: '#4FB3D9',
          light: '#E8F4FA',
        },
        rust: '#D97757',
        cream: '#FAF7F2',
        mist: '#EBEEF2',
        ink: '#1E2328',
        slate: '#5B6670',
        gold: '#E8B94A',
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        'widest': '.2em',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s ease-out',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
