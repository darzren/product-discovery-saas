import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f4ff",
          100: "#dde6ff",
          200: "#c3d1ff",
          300: "#9ab2ff",
          400: "#6b8bff",
          500: "#4a6cf7",
          600: "#3451eb",
          700: "#2c3fd4",
          800: "#2936ab",
          900: "#273087",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
