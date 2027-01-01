/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Contrast (WCAG AA): large text and icons need 3:1, normal text 4.5:1, on white and off-white
        'brand-orange': '#FA4B00', // large text, icons, accents
        'brand-orange-text': '#C73C00', // small text on a light background
        'brand-orange-button': '#D64100', // background behind white text
        'brand-offwhite': '#F4F3ED',
        'brand-dark': '#0A0A0A',
        'brand-card': '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Syne', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}