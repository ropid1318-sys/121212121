/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#111111',
          card: '#1A1A1A',
          header: '#1C1C1E',
          splash: '#1C1C1E',
          orange: '#FF6B1A',
          mint: '#00C8A0',
          blue: '#7BAAFF',
        },
      },
      fontFamily: {
        sans: [
          'Pretendard',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      borderRadius: {
        card: '12px',
      },
    },
  },
  plugins: [],
}
