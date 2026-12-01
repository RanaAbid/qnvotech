import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#02285F",
        blue: "#0070E8",
        cyan: "#01A8D2",
        "dot-teal": "#02B8BC",
        teal: "#05D597",
        slate: "#2B4473",
        amber: "#F59E0B",
        offwhite: "#F3F6FA",
        paper: "#F3F6FA",
        snow: "#FFFFFF",
        mist: "#E4EBF4",
        deep: "#011C42",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
      borderRadius: {
        qnvo: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
