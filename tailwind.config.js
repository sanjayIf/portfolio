export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: '#0a0a08',
        surface: '#141412',
        border: '#1f1e1c',
        accent: '#e63946',
        text: '#e8e2d9',
        'text-2': '#6b6560',
        'text-3': '#3d3a37',
        'warm-bg': '#faf7f2',
        'warm-surface': '#f5f0e8',
        'warm-text': '#2d2622',
        'warm-text-2': '#7a6f68',
        'warm-text-3': '#9a8f85',
        'warm-accent': '#c85a3a',
        'warm-border': '#e8dcd0',
      },
    },
  },
  plugins: [],
}
