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
        bg: "#F7F2EA",
        surface: "#EDE8DF",
        border: "#D8D2C8",
        ink: "#0C0B09",
        muted: "#8C8580",
        accent: "#E85D04",
        "accent-dark": "#C24A00",
        dark: "#111110",
        "dark-surface": "#1C1B19",
        "dark-border": "#2A2926",
      },
      keyframes: {
        breathe: { "0%,100%": { transform: "scale(1)", opacity: "0.7" }, "50%": { transform: "scale(1.25)", opacity: "1" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: {
        breathe: "breathe 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-plus-jakarta)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
