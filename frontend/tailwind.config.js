/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#003DA5',
          red: '#D4202A',
        },
        secondary: {
          blue: '#0066CC',
          gray: '#666666',
        },
      },
      fontFamily: {
        sans: ['Sarabun', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
