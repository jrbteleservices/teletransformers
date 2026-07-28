const { fontFamily } = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['./app/**/*.{ts,tsx,js,jsx}', './components/**/*.{ts,tsx,js,jsx}', './pages/**/*.{ts,tsx,js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        primary: 'var(--primary)',
        secondary: 'var(--secondary)',
        accentRed: 'var(--accent-red)',
        accentOrange: 'var(--accent-orange)'
      },
      fontFamily: {
        sans: ['InterVariable', ...fontFamily.sans]
      }
    }
  },
  plugins: []
};
