export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg:      '#1e1b18',
        cream:   '#faf5ee',
        accent:  '#d4956a',
        forest:  '#4a9e7e',
        violet:  '#8872b8',
        amber:   '#c89040',
      },
    },
  },
  plugins: [],
}
