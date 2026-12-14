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
        void: "#0A0A0A",
        charcoal: "#151413",
        bone: "#EAE5DC",
        stone: "#8C867B",
        gold: "#B89B5E",
        indigo: "#1B2240",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        devanagari: ["var(--font-devanagari)", "serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      letterSpacing: {
        editorial: "0.24em",
      },
    },
  },
  plugins: [],
};

export default config;
