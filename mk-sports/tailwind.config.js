/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#06080F",
          dark: "#0B101E",
          navy: "#0F172A",
          charcoal: "#151B2B",
          orange: "#FF6B1A",
          "orange-dark": "#E55A0F",
          gold: "#D4AF37",
          "gold-light": "#F4D03F",
          blue: "#00D4FF",
          "blue-deep": "#2563EB",
          neon: "#22FF88",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "slide-in": "slideIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "beam-sway": "beamSway 14s ease-in-out infinite alternate",
        "beam-sway-reverse": "beamSwayReverse 18s ease-in-out infinite alternate",
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite alternate",
        "gradient-x": "gradientX 6s ease infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: 0, transform: "translateX(-24px)" },
          "100%": { opacity: 1, transform: "translateX(0)" },
        },
        beamSway: {
          "0%": { transform: "translate3d(-4%, -2%, 0) rotate(-14deg) scale(1)", opacity: 0.45 },
          "100%": { transform: "translate3d(4%, 2%, 0) rotate(-6deg) scale(1.08)", opacity: 0.7 },
        },
        beamSwayReverse: {
          "0%": { transform: "translate3d(4%, -2%, 0) rotate(14deg) scale(1)", opacity: 0.4 },
          "100%": { transform: "translate3d(-4%, 3%, 0) rotate(6deg) scale(1.06)", opacity: 0.65 },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" },
        },
        pulseGlow: {
          "0%": { opacity: 0.45, transform: "scale(0.98)" },
          "100%": { opacity: 0.85, transform: "scale(1.04)" },
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      boxShadow: {
        "glow-orange": "0 0 30px -5px rgba(255, 107, 26, 0.45)",
        "glow-blue": "0 0 30px -5px rgba(0, 212, 255, 0.35)",
        "glow-neon": "0 0 28px -5px rgba(34, 255, 136, 0.3)",
        "glass": "0 20px 50px rgba(0, 0, 0, 0.55)",
      },
    },
  },
  plugins: [],
};
