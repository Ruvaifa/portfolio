/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#E2D0A8',
        ink:   '#0F0E0C',
        primary: '#E63E21',
        accent:  '#1C5FCC',
        signal:  '#8EE000',
        muted:   '#6F634A',
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'sans-serif'],
        serif:   ['Fraunces', 'serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
        sans:    ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
