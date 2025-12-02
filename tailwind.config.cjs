module.exports = {
  content: [
    './*.html',
    './**/*.html',
    './**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#b9ff66',
        'accent-green': '#caff6a',
        'dark': '#191a23',
        'dark-card': '#25262C'
      },
      borderRadius: {
        '40': '40px',
        '45': '45px'
      },
      maxWidth: {
        'container': '1280px'
      }
    }
  },
  plugins: [],
};
