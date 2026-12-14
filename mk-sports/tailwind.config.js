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
          black: "#0A0A0A",
          dark: "#111111",
          orange: "#FF6B1A",
          "orange-dark": "#E55A0F",
          gold: "#D4AF37",
          "gold-light": "#F4D03F",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', "sans-serif"], // Bold headings ku
        body: ['"Inter"', "sans-serif"],         // Normal text ku
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out",
        "slide-in": "slideIn 0.6s ease-out",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(30px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: 0, transform: "translateX(-30px)" },
          "100%": { opacity: 1, transform: "translateX(0)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(255,107,26,0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(255,107,26,0.6)" },
        },
      },
    },
  },
  plugins: [],
}