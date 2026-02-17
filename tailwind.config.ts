import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Paleta de colores: estética mexicana moderna, cálida
      colors: {
        brand: {
          orange: "#E8571A",      // Naranja principal - energía y calidez
          "orange-light": "#F4844A", // Naranja suave para hovers
          "orange-dark": "#C4421A",  // Naranja oscuro para activos
          red: "#C0392B",         // Rojo mexicano profundo
          "red-light": "#E74C3C",
          green: "#4A7C59",       // Verde suave tipo aguacate
          "green-light": "#6FAF82",
          cream: "#FBF5E6",       // Crema cálida - fondo principal
          "cream-dark": "#F0E6CC",
          brown: "#5C3317",       // Café oscuro - texto principal
          "brown-light": "#8B5E3C",
          gold: "#D4A017",        // Dorado acento
          "gold-light": "#E8C547",
        },
      },
      fontFamily: {
        // Tipografía: Playfair Display para headings, Lato para body
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        // Gradientes para el hero y secciones
        "hero-gradient": "linear-gradient(135deg, #C0392B 0%, #E8571A 50%, #D4A017 100%)",
        "card-gradient": "linear-gradient(180deg, transparent 50%, rgba(92,51,23,0.85) 100%)",
        "warm-pattern": "radial-gradient(ellipse at top, #FBF5E6 0%, #F0E6CC 100%)",
      },
      boxShadow: {
        "card": "0 4px 24px rgba(92, 51, 23, 0.12)",
        "card-hover": "0 8px 32px rgba(232, 87, 26, 0.25)",
        "cart": "0 0 40px rgba(92, 51, 23, 0.15)",
      },
      animation: {
        "slide-in": "slideIn 0.3s ease-out",
        "fade-up": "fadeUp 0.5s ease-out",
        "bounce-in": "bounceIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
      },
      keyframes: {
        slideIn: {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        fadeUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        bounceIn: {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
