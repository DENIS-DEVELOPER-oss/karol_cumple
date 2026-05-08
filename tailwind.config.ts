import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cursive: ["var(--font-vibes)", "cursive"],
        script: ["var(--font-script)", "cursive"],
        serif: ["var(--font-playfair)", "serif"],
      },
      colors: {
        cosmos: {
          deep: "#0a0420",
          mid: "#1a0d3d",
          edge: "#000010",
        },
        glow: {
          gold: "#ffd56b",
          rose: "#ff4d8d",
          violet: "#8a3df0",
          ice: "#4dd0ff",
        },
      },
      animation: {
        shine: "shine 4s linear infinite",
        "shine-slow": "shine 5s linear infinite",
        "rotate-frame": "spin 8s linear infinite",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "blink-slow": "blink 1.6s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        shine: {
          to: { backgroundPosition: "200% center" },
        },
        pulseSoft: {
          "0%,100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.08)" },
        },
        blink: {
          "0%,100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%,100%": { opacity: "0.3", transform: "scale(1)" },
          "50%": { opacity: "0.75", transform: "scale(1.2)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
