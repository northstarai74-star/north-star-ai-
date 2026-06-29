import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0F",
        accent: "#00D4C8",
        muted: "#8B8B9A",
        card: "#12121A",
        line: "#1E1E2E",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 212, 200, 0.15)",
        "glow-md": "0 0 40px rgba(0, 212, 200, 0.25)",
        "glow-lg": "0 0 60px rgba(0, 212, 200, 0.35)",
      },
      keyframes: {
        "cta-pulse": {
          "0%, 100%": {
            boxShadow:
              "0 0 20px rgba(0,212,200,0.4), 0 0 60px rgba(0,212,200,0.1)",
          },
          "50%": {
            boxShadow:
              "0 0 28px rgba(0,212,200,0.55), 0 0 72px rgba(0,212,200,0.2)",
          },
        },
        "dot-pulse": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.8)" },
        },
        "blob-pulse": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.6" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        ripple: {
          "0%": { transform: "translate(-50%, -50%) scale(0)", opacity: "0.5" },
          "100%": {
            transform: "translate(-50%, -50%) scale(28)",
            opacity: "0",
          },
        },
      },
      animation: {
        "cta-pulse": "cta-pulse 2s ease-in-out infinite",
        "dot-pulse": "dot-pulse 1.8s ease-in-out infinite",
        "blob-pulse": "blob-pulse 4s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        ripple: "ripple 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
