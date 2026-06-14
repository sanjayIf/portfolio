export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg: '#0a0d12',
        surface: '#11161d',
        border: '#1e2630',
        accent: '#22d3ee',
        text: '#e6edf3',
        'text-2': '#8b97a6',
        'text-3': '#5b6675',
      },
    },
  },
  plugins: [],
}
