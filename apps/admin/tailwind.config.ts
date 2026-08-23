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
        },
        ink: {
          DEFAULT: "#1A1013",
          soft: "#3B2229",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}

export default config
