/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./scripts/*.js"
  ],
  theme: {
    extend: {
      colors: {
        'accent-green': '#caff6a',
        'brand-green': '#b9ff66',
        'dark': '#191a23',
        'dark-card': '#25262C',
      },
      fontFamily: {
        'space': ['Space Grotesk', 'sans-serif'],
      },
      maxWidth: {
        'container': '1280px',
      },
      borderRadius: {
        '40': '40px',
        '45': '45px',
      },
      boxShadow: {
        'card': '0px 5px 0px #191a23',
        'process': '0px 6px 0px #191a23',
      },
    },
  },
  plugins: [],
}