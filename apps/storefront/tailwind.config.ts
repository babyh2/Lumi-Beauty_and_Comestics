import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
    "../../packages/shared/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          DEFAULT: "#7A2E45",
          dark: "#5E2338",
          mid: "#D98BA3",
          border: "#E9BFCA",
          tint: "#FBEAEE",
          "tint-hover": "#F6C9D4",
          light: "#FADEE3",
        },
        paper: {
          DEFAULT: "#F6F1E8",
          light: "#FBF7EF",
        },
        amber: {
          DEFAULT: "#C8853F",
          hover: "#A86B2C",
          tint: "#F0E3D0",
        },
        border: {
          DEFAULT: "#E2D9C8",
        },
        ink: {
          DEFAULT: "#1A1013",
          soft: "#3B2229",
          muted: "#8A8A80",
        },
        charcoal: "#2A2723",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        display: ["DM Serif Display", "Roboto Slab", "Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        warm: "0 4px 6px -1px rgba(194, 133, 63, 0.1), 0 2px 4px -1px rgba(194, 133, 63, 0.06)",
        "warm-lg": "0 10px 15px -3px rgba(194, 133, 63, 0.1), 0 4px 6px -2px rgba(194, 133, 63, 0.05)",
      },
      borderRadius: {
        card: "0.75rem",
      },
    },
  },
  plugins: [],
}

export default config
