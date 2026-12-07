/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0D0907',
          900: '#140E0A',
          800: '#1D140E',
          700: '#2A1C14',
        },
        accentOrange: {
          DEFAULT: '#F97316',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
        },
        warmBrown: {
          DEFAULT: '#7C3F1C',
          300: '#C68B59',
          500: '#9A582D',
          700: '#7C3F1C',
          800: '#542B13',
          900: '#2E180B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 36px -8px rgba(249, 115, 22, 0.45)',
        'glow-brown': '0 0 36px -8px rgba(154, 88, 45, 0.4)',
        card: '0 20px 50px -15px rgba(13, 9, 7, 0.75)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'accent-gradient': 'linear-gradient(135deg, #FB923C 0%, #F97316 55%, #9A582D 100%)',
      },
    },
  },
  plugins: [],
};
