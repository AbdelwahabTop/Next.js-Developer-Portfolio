/** @type {import('tailwindcss').Config} */

const { fontFamily } = require("tailwindcss/defaultTheme");

module.exports = {
  content: [
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-archivo)", ...fontFamily.sans],
      },
      colors: {
        dark: "#14232B",
        light: "#F2F5F5",
        primary: "#8F5709", // logo amber, darkened for text on light
        primaryDark: "#E9A54F", // logo amber
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
      },
      backgroundImage: {
        circularLight:
          "repeating-radial-gradient(rgba(20,35,43,0.4) 2px,#F2F5F5 5px,#F2F5F5 100px)",

        circularDark:
          "repeating-radial-gradient(rgba(255,255,255,0.5) 2px,#14232B 8px,#14232B 100px)",

        circularLightLg:
          "repeating-radial-gradient(rgba(20,35,43,0.4) 2px,#F2F5F5 5px,#F2F5F5 80px)",

        circularDarkLg:
          "repeating-radial-gradient(rgba(255,255,255,0.5) 2px,#14232B 8px,#14232B 80px)",

        circularLightMd:
          "repeating-radial-gradient(rgba(20,35,43,0.4) 2px,#F2F5F5 5px,#F2F5F5 60px)",

        circularDarkMd:
          "repeating-radial-gradient(rgba(255,255,255,0.5) 2px,#14232B 6px,#14232B 60px)",

        circularLightSm:
          "repeating-radial-gradient(rgba(20,35,43,0.4) 2px,#F2F5F5 5px,#F2F5F5 40px)",

        circularDarkSm:
          "repeating-radial-gradient(rgba(255,255,255,0.5) 2px,#14232B 4px,#14232B 40px)",
      },
    },
    screens: {
      "2xl": { max: "1535px" },
      // => @media (max-width: 1535px) { ... }

      xl: { max: "1279px" },
      // => @media (max-width: 1279px) { ... }

      lg: { max: "1023px" },
      // => @media (max-width: 1023px) { ... }

      md: { max: "767px" },
      // => @media (max-width: 767px) { ... }

      sm: { max: "639px" },
      // => @media (max-width: 639px) { ... }

      xs: { max: "479px" },
      // => @media (max-width: 479px) { ... }
    },
  },
  plugins: [],
};
