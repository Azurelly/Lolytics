import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          950: "#060912",
          900: "#0a0f1d",
          850: "#0f1627",
          800: "#141d31",
          750: "#19243a"
        },
        accent: {
          cyan: "#22d3ee",
          blue: "#60a5fa",
          emerald: "#34d399",
          violet: "#a78bfa",
          rose: "#fb7185",
          gold: "#fbbf24"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(34, 211, 238, 0.12)",
        card: "0 18px 48px rgba(0, 0, 0, 0.28)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at top left, rgba(34, 211, 238, 0.18), transparent 34rem), radial-gradient(circle at top right, rgba(52, 211, 153, 0.13), transparent 28rem)"
      }
    }
  },
  plugins: []
};

export default config;
