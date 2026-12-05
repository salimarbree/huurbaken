import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B2620",
        forest: "#10382F",
        pine: "#1B5C4A",
        sage: "#7E9C8B",
        sand: "#F2EBDD",
        cream: "#FBF7F0",
        paper: "#FFFFFF",
        clay: "#B96A3D",
        "clay-soft": "#E9B18B",
        line: "#E4DCCD",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,38,32,0.04), 0 18px 40px -24px rgba(11,38,32,0.35)",
        lift: "0 2px 4px rgba(11,38,32,0.05), 0 28px 60px -30px rgba(11,38,32,0.45)",
        float: "0 4px 10px rgba(11,38,32,0.06), 0 30px 60px -28px rgba(11,38,32,0.35)",
      },
      maxWidth: {
        content: "1180px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
