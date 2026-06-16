import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        pitch: {
          950: "#05070D",
          900: "#07111F",
          800: "#0D1524",
          700: "#142036"
        },
        electric: "#00FF88",
        cyan: "#00CFFF",
        warning: "#FFB800",
        danger: "#FF4D4F"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 38px rgba(0, 255, 136, 0.24)",
        cyan: "0 0 32px rgba(0, 207, 255, 0.22)"
      },
      backgroundImage: {
        "field-lines":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        "elite-gradient": "linear-gradient(135deg, #00ff88, #00cfff)"
      },
      keyframes: {
        pulseScore: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: ".68", transform: "scale(1.08)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        "pulse-score": "pulseScore 1.4s ease-in-out infinite",
        float: "float 5s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
