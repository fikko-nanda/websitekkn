module.exports = {
  darkMode: "class",

  content: [
    "./*.html",
    "./**/*.html",
    "./**/*.js",
    "./src/**/*.{html,js}",
  ],

  theme: {
    extend: {
      animation: {
        "fade-in": "fadeIn 1s ease-in-out forwards",
        "fade-in-delay": "fadeIn 1.5s ease-in-out forwards",
      },

      keyframes: {
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
