/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0C10",
          surface: "#12151B",
          raised: "#191D25",
          border: "#242832",
        },
        paper: "#EDEAE2",
        muted: "#8B90A0",
        amber: {
          DEFAULT: "#22D3EE",
          light: "#67E8F9",
          dim: "#0E7490",
        },
        signal: "#38BDF8",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
      backgroundImage: {
        "glow-amber":
          "radial-gradient(600px circle at var(--x, 50%) var(--y, 0%), rgba(34,211,238,0.16), transparent 60%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
