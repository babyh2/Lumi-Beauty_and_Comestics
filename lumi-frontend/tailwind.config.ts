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
        // Warm paper palette
        paper: {
          DEFAULT: "#F6F1E8",
          light: "#FBF7EF",
        },
        // Amber/Caramel accent
        amber: {
          DEFAULT: "#C8853F",
          hover: "#A86B2C",
          tint: "#F0E3D0",
        },
        // Borders
        border: {
          DEFAULT: "#E2D9C8",
        },
        // Text colors
        ink: {
          DEFAULT: "#1F2421",
          muted: "#8A8A80",
        },
        // Dark warm charcoal
        charcoal: "#2A2723",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        display: [
          "DM Serif Display",
          "Roboto Slab",
          "Fraunces",
          "Georgia",
          "serif",
        ],
      },
      boxShadow: {
        warm: "0 4px 6px -1px rgba(194, 133, 63, 0.1), 0 2px 4px -1px rgba(194, 133, 63, 0.06)",
        "warm-lg":
          "0 10px 15px -3px rgba(194, 133, 63, 0.1), 0 4px 6px -2px rgba(194, 133, 63, 0.05)",
      },
      borderRadius: {
        card: "0.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
