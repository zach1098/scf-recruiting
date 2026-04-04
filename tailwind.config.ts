import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0d253e",
        "primary-container": "#253b55",
        secondary: "#005faf",
        "secondary-container": "#67a8ff",
        "secondary-fixed": "#d4e3ff",
        background: "#f8f9ff",
        surface: "#f8f9ff",
        "surface-container": "#e5eeff",
        "surface-container-high": "#dce9ff",
        "surface-container-highest": "#d2e4ff",
        "on-surface": "#031c35",
        "on-primary": "#ffffff",
        outline: "#74777e",
        "outline-variant": "#c4c6ce",
        error: "#ba1a1a",
      },
      fontFamily: {
        headline: ["var(--font-manrope)", "Manrope", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
