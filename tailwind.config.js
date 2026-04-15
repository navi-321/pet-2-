/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: '#2D5A3D',
        'forest-light': '#3D7A52',
        'forest-dark': '#1F3D2A',
        sage: '#8FA68E',
        'sage-light': '#A8C4A7',
        'sage-dark': '#6B826A',
        stone: '#E8E2D9',
        'stone-light': '#F2EFE9',
        'stone-dark': '#D4CFC4',
        cream: '#FAFAF8',
        'cream-warm': '#F5F3EF',
        moss: '#6B7B4C',
        'moss-light': '#8FA672',
        charcoal: '#2C3E33',
        'charcoal-light': '#4A5E52',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '1.5rem',
        '5xl': '2rem',
      },
    },
  },
  plugins: [],
};