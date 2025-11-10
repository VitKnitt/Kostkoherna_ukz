/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        one: "#003049",
        two: "#00AF4D",
        three: "#F7BA35",
        four: "#006CB7",
        five: "#E3000B",
        six: "white",
        seven: "black",
        eight: "#FAC400",
        nine: "#ff8000",
        ten: "#dbe2e4ff"
      },
      fontFamily: {
        sans: ["Cormorant Garamond", "serif"],
        body: ["Italiana", "sans-serif"],
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(calc(-250px * 7))" },
        },
      },
      animation: {
        scroll: "scroll 40s linear infinite",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"), // plugin pro hezčí formuláře <input type="text" className="form-input mt-1 block w-full" />
    require("@tailwindcss/typography"), // plugin pro lepší typografii (prose třídy) className="prose"
    require("@tailwindcss/aspect-ratio"), // plugin pro poměr stran obrázků className="aspect-w-16 aspect-h-9"
  ],
};