/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}'],
  theme: {
    extend: {
      colors: {
        iris: {
          50: '#f8f5fc',
          100: '#f1e9fb',
          200: '#e2d1f7',
          300: '#c7a8ef',
          400: '#a675e4',
          500: '#8c4bd9',
          600: '#7636c5',
          700: '#622ca4',
          800: '#4f2583',
          900: '#3f2068'
        }
      }
    }
  },
  plugins: []
};
