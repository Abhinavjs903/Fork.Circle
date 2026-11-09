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
        canvas: "rgb(var(--theme-canvas) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--theme-surface) / <alpha-value>)",
          elevated: "rgb(var(--theme-elevated) / <alpha-value>)",
          subtle: "rgb(var(--theme-subtle) / <alpha-value>)",
          border: "rgb(var(--theme-border) / <alpha-value>)",
          "border-subtle": "rgb(var(--theme-border-subtle) / <alpha-value>)",
        },
        cyan: {
          electric: "rgb(var(--theme-accent) / <alpha-value>)",
          neon: "rgb(var(--theme-accent-alt) / <alpha-value>)",
          dim: "rgb(var(--theme-accent-dim) / <alpha-value>)",
          glow: "rgb(var(--theme-accent) / 0.15)",
        },
        offwhite: {
          50: "rgb(var(--theme-text) / <alpha-value>)",
          100: "rgb(var(--theme-text) / <alpha-value>)",
          200: "rgb(var(--theme-secondary) / <alpha-value>)",
          300: "rgb(var(--theme-muted) / <alpha-value>)",
        },
        dim: {
          DEFAULT: "rgb(var(--theme-muted) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "grid-pattern": "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
        "grid-cyan": "linear-gradient(to right, rgba(0, 242, 254, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 242, 254, 0.06) 1px, transparent 1px)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s infinite linear",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
