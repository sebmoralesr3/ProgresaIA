import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F2EA",
        teal: {
          DEFAULT: "#0D6E6F",
          dark: "#095557",
          light: "#DCEDEC"
        },
        orange: "#D48225",
        ink: "#201B14",
        beige: "#EFE6D9"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(32, 27, 20, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
