export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        base: "var(--bg-base)",
        surface: "var(--bg-surface)",
        "surface-2": "var(--bg-surface-2)",
        ink: "var(--text-primary)",
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        border: {
          subtle: "var(--border-subtle)",
          DEFAULT: "var(--border-default)",
          bright: "var(--border-bright)",
          chip: "var(--border-chip)",
          control: "var(--border-control)",
        },
        accent: {
          DEFAULT: "#5EEAD4",
          soft: "rgba(94, 234, 212, 0.12)",
          dim: "rgba(94, 234, 212, 0.2)",
          glow: "rgba(94, 234, 212, 0.35)",
          control: "rgba(94, 234, 212, 0.55)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        ambient: "0 24px 70px -24px rgba(0, 0, 0, 0.6)",
        glow: "0 0 24px -4px rgba(94, 234, 212, 0.35)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "200ms",
      },
      transitionTimingFunction: {
        standard: "cubic-bezier(0.2, 0, 0, 1)",
      },
      keyframes: {
        pingSlow: {
          "0%": { transform: "scale(0.6)", opacity: "0.6" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
        scanSweep: {
          "0%": { transform: "translateY(-6%)", opacity: "0" },
          "12%": { opacity: "0.6" },
          "88%": { opacity: "0.6" },
          "100%": { transform: "translateY(106%)", opacity: "0" },
        },
      },
      animation: {
        pingSlow: "pingSlow 2s ease-out infinite",
        scanSweep: "scanSweep 9s linear infinite",
      },
    },
  },

  plugins: [],
};
