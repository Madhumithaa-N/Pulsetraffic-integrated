/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/*/.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1e40af",
        danger: "#dc2626",
        warning: "#d97706",
        success: "#16a34a",
      },
    },
  },
  plugins: [],
};
