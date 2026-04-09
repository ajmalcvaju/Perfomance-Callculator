/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 10px 25px rgba(0,0,0,0.08)',
        glow: '0 0 30px rgba(34, 197, 94, 0.4)'
      },
      colors: {
        success: '#22c55e',
        warning: '#eab308',
        danger: '#ef4444'
      }
    }
  },
  plugins: []
}
