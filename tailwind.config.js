/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f0f8',
          100: '#cce1f1',
          200: '#99c3e3',
          300: '#66a5d5',
          400: '#3387c7',
          500: '#004B8D',
          600: '#003d74',
          700: '#002e5b',
          800: '#001f42',
          900: '#001029',
        },
        secondary: {
          50: '#fff5e6',
          100: '#ffebcc',
          200: '#ffd699',
          300: '#ffc266',
          400: '#ffad33',
          500: '#FF9933',
          600: '#e67a00',
          700: '#cc6b00',
          800: '#b35c00',
          900: '#994d00',
        },
      },
    },
  },
  plugins: [],
}

