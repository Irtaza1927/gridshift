// tailwind configuration with the custom gridshift color tokens and typefaces
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0A0F0D',
        surface: '#141A17',
        clean: '#00FF88',
        warn: '#FFD166',
        dirty: '#FF4444',
        ink: {
          DEFAULT: '#E8F5EE',
          muted: '#8A9A91',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
