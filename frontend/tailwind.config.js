/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#0ea5e9',
        'blue-600': '#0284c7',
        'blue-700': '#0369a1',
        'text-primary': '#0f172a',
        'text-secondary': '#334155',
        'text-muted': '#475569',
        'text-light': '#64748b',
        'primary-green': '#228B22'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto']
      }
    }
  },
  plugins: []
}
