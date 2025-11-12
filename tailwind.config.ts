import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0ABAB5",
          light: "#4DD4CF",
          dark: "#089B96",
          soft: "#E0F7F6",
        },
        tiffany: {
          blue: "#0ABAB5",
          light: "#4DD4CF",
          dark: "#089B96",
          soft: "#E0F7F6",
          cream: "#F8F6F3",
          gold: "#D4AF37",
        },
        healing: {
          lavender: "#8B7FA8",
          sage: "#9CAF88",
          sky: "#A8C5E0",
          cream: "#FAF8F5",
          rose: "#D4A5A5",
        },
        emotion: {
          anxious: "#3b82f6",
          grief: "#6366f1",
          guilt: "#8b5cf6",
          shame: "#a855f7",
          anger: "#ef4444",
          loneliness: "#f59e0b",
          sadness: "#64748b",
          hope: "#10b981",
          gratitude: "#22c55e",
          joy: "#fbbf24",
          peace: "#60a5fa",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Merriweather", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;

