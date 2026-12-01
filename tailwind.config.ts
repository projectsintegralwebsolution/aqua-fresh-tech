import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050d1a",
          900: "#071224",
          850: "#0b192c",
          800: "#0f2342",
          700: "#16335d",
          600: "#1e437b",
        },
        aqua: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
        primary: {
          DEFAULT: "#0077b6",
          dark: "#03045e",
          light: "#00b4d8",
          cyan: "#90e0ef",
          surface: "#caf0f8",
        },
      },
      fontFamily: {
        sans: ["Roboto", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Arial", "sans-serif"],
        heading: ["Roboto", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Arial", "sans-serif"],
      },
      fontSize: {
        xs: ["13px", { lineHeight: "1.25rem" }],
        sm: ["15px", { lineHeight: "1.375rem" }],
        base: ["17px", { lineHeight: "1.625rem" }],
        lg: ["19px", { lineHeight: "1.75rem" }],
        xl: ["21px", { lineHeight: "1.875rem" }],
        "2xl": ["25px", { lineHeight: "2.125rem" }],
        "3xl": ["31px", { lineHeight: "2.375rem" }],
        "4xl": ["37px", { lineHeight: "2.625rem" }],
        "5xl": ["49px", { lineHeight: "1.15" }],
        "6xl": ["61px", { lineHeight: "1.1" }],
        "7xl": ["73px", { lineHeight: "1" }],
        "8xl": ["97px", { lineHeight: "1" }],
        "9xl": ["129px", { lineHeight: "1" }],
      },
      boxShadow: {
        premium: "0 10px 30px -5px rgba(11, 25, 44, 0.08), 0 4px 6px -2px rgba(11, 25, 44, 0.03)",
        "premium-hover": "0 20px 40px -10px rgba(11, 25, 44, 0.14), 0 8px 12px -3px rgba(14, 165, 233, 0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
