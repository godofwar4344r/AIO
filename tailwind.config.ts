import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        foreground: "#FAF6F1",
        primary: {
          DEFAULT: "#C9A227",
          hover: "#E3BE49",
          neon: "#7A0B1B",
        },
        card: {
          DEFAULT: "#101521",
          dark: "#0A0A0A",
          border: "#272727",
        },
        secondary: {
          DEFAULT: "#E7E0D6",
          muted: "#9A968E",
        },
        ink: "#0A1F44",
        grey: {
          base: "#272727",
          light: "#9A968E",
          border: "#333333",
        },
        accent: {
          orange: "#C9A227",
          green: "#2EA86F",
          red: "#7A0B1B",
        },
      },
      fontFamily: {
        sans: ["var(--font-aeonik)", "var(--font-avenir)", "system-ui", "-apple-system", "sans-serif"],
        aeonik: ["var(--font-aeonik)", "Aeonik Pro", "system-ui", "-apple-system", "sans-serif"],
        avenir: ["var(--font-avenir)", "Avenir Next", "Avenir", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "IBM Plex Mono", "ui-monospace", "monospace"],
      },
      keyframes: {
        "hx-egg-glint": {
          "0%, 86%, 100%": { textShadow: "none" },
          "92%": { textShadow: "0 0 16px rgba(255, 107, 0, 0.9), 0 0 32px rgba(255, 107, 0, 0.4)" },
        },
        "hx-pop": {
          "0%": { opacity: "0", transform: "scale(0.96) translateY(20px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        "hx-fade": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "hx-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        "hx-tab-release": {
          "0%": { color: "#1d1d1d" },
          "45%": { color: "#8a8a8a" },
          "100%": { color: "#f4f4f4" },
        },
        "shimmer": {
          "100%": { transform: "translate(100%)" },
        },
        "skeleton-sweep": {
          "0%": { backgroundPosition: "100% 0" },
          "100%": { backgroundPosition: "0 0" },
        },
        "gradient-text-move": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "300% 50%" },
        },
        "border-beam": {
          "100%": { transform: "rotate(360deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
      },
      animation: {
        "egg-glint": "hx-egg-glint 4s ease-in-out infinite",
        "hx-pop": "hx-pop 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "hx-fade": "hx-fade 0.3s ease-out forwards",
        "hx-up": "hx-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "gradient-text": "gradient-text-move 6s linear infinite",
        "border-beam": "border-beam 4s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(circle at 50% 30%, rgba(255, 95, 0, 0.15) 0%, rgba(17, 17, 17, 0) 70%)",
        "card-glass": "linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%)",
      },
      boxShadow: {
        "glow-orange": "0 0 35px -5px rgba(255, 95, 0, 0.3)",
        "glow-subtle": "0 0 20px -3px rgba(255, 255, 255, 0.05)",
        "glass-inner": "inset 0 1px 0 0 rgba(255, 255, 255, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
