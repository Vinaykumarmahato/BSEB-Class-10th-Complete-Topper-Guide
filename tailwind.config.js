/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1a237e',
        accent: '#ff6f00',
        success: '#2e7d32',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Noto Sans Devanagari', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
