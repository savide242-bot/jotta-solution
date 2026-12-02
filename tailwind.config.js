/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: {
            950: '#060E1A',
            900: '#0A1728',
            800: '#0F243E',
            700: '#16365C',
            600: '#1F4B7D',
            500: '#2B65A3',
          },
          cyan: {
            400: '#22D3EE',
            500: '#06B6D4',
            600: '#0891B2',
            700: '#0E7490',
          },
          cream: {
            DEFAULT: '#F7F3EB',
            light: '#FAF7F0',
            deep: '#EFE9DC',
            border: '#E3DBC8',
          },
          light: '#F7F3EB',
          card: '#FAF7F0',
          border: '#E3DBC8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      transitionDuration: {
        800: '800ms',
        900: '900ms',
      },
    },
  },
  plugins: [],
}
