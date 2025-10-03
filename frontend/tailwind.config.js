/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          600: '#4f46e5',
          700: '#4338ca'
        }
      },
      boxShadow: {
        glass: '0 8px 30px rgba(0,0,0,0.25)'
      }
    }
  },
  plugins: []
}


