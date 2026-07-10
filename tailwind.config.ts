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
        // brand
        brand: {
          DEFAULT: "#097D94",
          bright: "#2AA6BF",
          hover: "#0A6E83",
          ink: "#0C2B31",
        },
        // Console surface (deep ink-teal - "the exhibit table")
        console: {
          bg: "#08252B",
          surface: "#0C2E35",
          border: "#113940",
          muted: "#7C908E",
        },
        // Sales Room surface (warm paper - "the record")
        room: {
          bg: "#E7E4DC",
          surface: "#FBFAF6",
          border: "#E1DED6",
          muted: "#6C7B7A",
        },
        // Signal palette (separate from brand)
        signal: {
          green: "#2BA46B",
          amber: "#E0A94A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
