/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    '../../packages/ui/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    '../../apps/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Screens

      screens: {
        xsm: '375px',
        // => @media (min-width: 375px) { ... }

        sm: '640px',
        // => @media (min-width: 640px) { ... }

        md: '768px',
        // => @media (min-width: 768px) { ... }

        lg: '1024px',
        // => @media (min-width: 1024px) { ... }

        xl: '1280px',
        // => @media (min-width: 1280px) { ... }
        '2xl': '1536px',
        // => @media (min-width: 1440px) { ... }
      },

      // Color scheme
      colors: {
        'lil-forest': '#223843',
        'lil-pink': '#C089AC',
        'lil-mint': '#f5faf9',
        'lil-brown': '#D8B4A0',
        'lil-orange': '#D77610',
        'lil-green': '#3E6261',
        'lil-red': '#C62D3F',
        'lil-blue': '#2C4D96',
        'lil-yellow': '#E0A75D',
        'lil-sky': '#7DB7DA',
        'twitter-default': '#1B2B34',
        'twitter-hover': '#3E6479',
        'twitter-active': '#1B98E0',
        'twitter-disabled': '#938C78',
      },

      // Fonts
      fontFamily: {
        redhat: ['"RedHatDisplay-Regular"'],
        teko: ['"Teko-Regular"'],
        roundo: ['"Roundo-Regular"'],
      },

      // Hard Box Shadow
      boxShadow: {
        container: '-2px 3px',
        button: '-4px 5px',
        buttonHover: '0px 5px',
      },

      // Text Shadow
      textShadow: {
        sm: '0 1px 2px var(--tw-shadow-color)',
        DEFAULT: '0 2px 4px var(--tw-shadow-color)',
        lg: '0 8px 16px var(--tw-shadow-color)',
      },
    },
  },
  plugins: [],
}
