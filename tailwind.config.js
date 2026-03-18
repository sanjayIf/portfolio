export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        void: '#0a0a0a',
        accent: '#4fc3f7',
        copper: '#b87333',
        silver: '#c0c0c0',
        teal: '#2dd4bf',
      },
    },
  },
  plugins: [],
}
