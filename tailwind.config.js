/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#34B7A7", // use as bg-primary, text-primary
          light: "#5DC5B9", // use as dark:text-primary-light
          dark: "#268A7E", // use as hover:bg-primary-dark
        },
        secondary: {
          DEFAULT: "#E9E8E6", // use as bg-secondary, text-secondary
          light: "#F5F4F3", // light mode background
          dark: "#1B1B1B", // dark mode background
        },
      },
    },
  },
  plugins: [],
};
