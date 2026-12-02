/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        system: {
          dark: '#05050A',
          card: '#0F0F1A',
          purple: '#7C5CFF',
          blue: '#2F6BFF',
          text: '#E2E2E8',
          muted: '#8B8B9E',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'glow-purple': 'radial-gradient(circle at center, rgba(124, 92, 255, 0.15) 0%, transparent 70%)',
      }
    },
  },
  plugins: [],
          }
