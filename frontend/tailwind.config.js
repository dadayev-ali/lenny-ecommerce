/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      padding: '1rem',
      center: true,
    },
    extend: {
      colors: {
        green: {
          100: '#1E4C2F',
          200: '#257E34',
          300: '#1D9E34',
        },
        black: {
          100: '#0B0F0E',
          200: '#1D2322',
          300: '#313736',
        },
        grey: {
          100: '#818B9C',
          200: '#9BA6B9',
          300: '#BCC5D4',
        },
        orange: {
          100: '#FFA439',
          200: '#AAAFBE',
          300: '#FCECE1',
        },
        red: {
          100: '#E04124',
          200: '#EF907F',
          300: '#F9BCB1',
        },
        lightGrey: {
          100: '#F1F1F1',
          200: '#F6F6F6',
          300: '#F9F9F9',
        },
        darkGrey: {
          100: '#E4E9EE',
          200: '#F0F3F6',
          300: '#F8F9FC',
        },
      },
    },
  },
  plugins: [],
};
