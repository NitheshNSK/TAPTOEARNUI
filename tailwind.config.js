/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        akshar: ['"Akshar"', "sans-serif"],
        alatsi: ['"Alatsi"', "sans-serif"],
        candal: ['"Candal"', "sans-serif"],
        inter: ['"Inter"', "sans-serif"],
        poppins: ['"Poppins"', "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 1s ease-out",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
