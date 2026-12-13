import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"], display: ["var(--font-display)", "system-ui", "sans-serif"] },
      colors: {
        plum: { DEFAULT: "#2A1138", 900: "#1B0A26", 800: "#3A1A4D", 700: "#52296B", 200: "#D9C6E6", 100: "#EFE5F6" },
        blush: "#FFF3F6",
        orchid: "#8E3BC4",
        rose: { DEFAULT: "#E5336B", deep: "#C21F55" },
        petal: "#FFB8CC",
        tile: "#FEFAF5",
      },
      keyframes: {
        fadeUp: { "0%": { opacity: "0", transform: "translateY(20px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        scaleIn: { "0%": { opacity: "0", transform: "scale(.95) translateY(10px)" }, "100%": { opacity: "1", transform: "scale(1) translateY(0)" } },
        flipIn: { "0%": { opacity: "0", transform: "rotateX(-16deg) translateY(28px) scale(.96)" }, "100%": { opacity: "1", transform: "rotateX(0) translateY(0) scale(1)" } },
        float: { "0%,100%": { transform: "translate3d(0,0,0)" }, "50%": { transform: "translate3d(0,-12px,0)" } },
      },
      animation: {
        fadeUp: "fadeUp .7s cubic-bezier(.22,1,.36,1) both",
        fadeIn: "fadeIn .3s ease-out both",
        scaleIn: "scaleIn .3s cubic-bezier(.22,1,.36,1) both",
        flipIn: "flipIn .5s cubic-bezier(.22,1,.36,1) both",
        float: "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
