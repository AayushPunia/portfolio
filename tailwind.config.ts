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
        black: "#000000",
        "black-muted": "#0A0A0A",
        "black-light": "#1A1A1A",
        neon: "#00FF41",
        "neon-muted": "rgba(0, 255, 65, 0.15)",
        electric: "#00F0FF",
        purple: "#B026FF",
        white: "#FFFFFF",
        grey: "#A3A3A3",
        "grey-dark": "#404040",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        serif: ["var(--font-playfair)", "serif"],
      },
      fontSize: {
        "display-xxl": ["clamp(4rem, 12vw, 9rem)", { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "display-xl": ["clamp(3rem, 7vw, 5.5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.2rem, 4.5vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.5rem, 3vw, 2rem)", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "nav": "80px",
      },
      maxWidth: {
        container: "1400px",
        prose: "680px",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        "neon-glow": "0 0 20px rgba(0, 255, 65, 0.15)",
        "neon-glow-strong": "0 0 30px rgba(0, 255, 65, 0.3)",
        "aurora-glow": "0 0 40px rgba(0, 240, 255, 0.2), 0 0 80px rgba(176, 38, 255, 0.1)",
      },
      animation: {
        "cursor-blink": "cursorBlink 1.1s step-end infinite",
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marqueeReverse 40s linear infinite",
        "slow-spin": "spin 20s linear infinite",
      },
      keyframes: {
        cursorBlink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
