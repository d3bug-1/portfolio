export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        base: "#07090A",
        surface: "#0D1112",
        "surface-2": "#111718",
        border: {
          DEFAULT: "rgba(255,255,255,0.08)",
          bright: "rgba(255,255,255,0.16)",
        },
        ink: "#F2F5F3",
        muted: "#8A9691",
        "muted-dim": "#565F5B",
        accent: {
          DEFAULT: "#5EEAD4",
          soft: "rgba(94,234,212,0.12)",
          dim: "rgba(94,234,212,0.2)",
          glow: "rgba(94,234,212,0.35)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        ambient: "0 24px 70px -24px rgba(0,0,0,0.6)",
        glow: "0 0 24px -4px rgba(94,234,212,0.35)",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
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
        blink: "blink 1s step-start infinite",
        pingSlow: "pingSlow 2s ease-out infinite",
        scanSweep: "scanSweep 9s linear infinite",
      },
    },
  },

  plugins: []
};
