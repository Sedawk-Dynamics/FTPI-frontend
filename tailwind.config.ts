import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#e8ecf1',
          100: '#c5cdd9',
          200: '#9eadc0',
          300: '#778da6',
          400: '#597593',
          500: '#3b5d80',
          600: '#345578',
          700: '#2b4b6d',
          800: '#1e3a5f',
          900: '#152d4f',
          950: '#0d1f3c',
        },
        gold: {
          50: '#faf6ed',
          100: '#f3e8cf',
          200: '#e8d3a0',
          300: '#dcbd70',
          400: '#d4a843',
          500: '#c99a2e',
          600: '#b27a24',
          700: '#955c20',
          800: '#7a4a21',
          900: '#663d1f',
          950: '#3a200f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
