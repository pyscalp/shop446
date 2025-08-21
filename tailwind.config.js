/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4CAF50', // A friendly green
        secondary: '#FFC107', // A warm yellow
        accent: '#2196F3', // A clear blue
        dark: '#333333',
        light: '#F5F5F5',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #4CAF50, #8BC34A)',
      },
    },
  },
  plugins: [],
}