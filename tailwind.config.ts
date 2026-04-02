import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        scf: {
          orange: "#FF6B00",
          yellow: "#FFD700",
          electric: "#00D4FF",
          neon: "#39FF14",
          dark: "#0A0A0F",
          darker: "#050508",
          mid: "#12121A",
          card: "#1A1A26",
          border: "#2A2A3A",
        },
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        heading: ["var(--font-oswald)", "sans-serif"],
        body: ["var(--font-barlow)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
