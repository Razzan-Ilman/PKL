/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light theme (pastel)
        "pastel-blue": "#BFD7ED",
        "pastel-peach": "#F7D1BA",
        "pastel-lavender": "#DCC7FF",
        // Dark theme (space)
        "space-indigo": "#0D0B33",
        "cosmic-purple": "#7A3FFF",
        "neon-cyan": "#15F3FF",
        // Ocean Blue palette (nested for easier usage)
        ocean: {
          bg: '#A8DAF4',      // Background (60%)
          primary: '#9EE6F1', // Primary Element (30%)
          accent: '#79CACD',  // Accent/CTA (10%)
          dark: '#0F3B57',    // Untuk teks gelap
          black: '#1A1A1A',   // Alternatif teks
        },
        // Text contrast
        "light-text": "#1A1D22",
        "dark-text": "#F1F3FF",
      },
      boxShadow: {
        "card-light": "0 4px 18px rgba(0,0,0,0.06)",
        "card-dark": "0 0 35px rgba(21,243,255,0.25)",
        "nav-light": "0 4px 20px rgba(0,0,0,0.08)",
        "nav-dark": "0 0 30px rgba(0,255,255,0.12)",
      },
      keyframes: {
        auroraFloat: {
          "0%": { transform: "translate(0,0) scale(1)", opacity: "0.09" },
          "50%": { transform: "translate(6%, -6%) scale(1.02)", opacity: "0.12" },
          "100%": { transform: "translate(0,0) scale(1)", opacity: "0.09" },
        },
        fadeSlideIn: {
          "0%": { opacity: "0", transform: "translateY(15px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scrollReveal: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "aurora-float": "auroraFloat 38s ease-in-out infinite",
        "fade-slide": "fadeSlideIn 0.18s ease-out forwards",
        "reveal": "scrollReveal 0.4s ease-out forwards",
      },
      backgroundImage: (theme) => ({
        "hero-light": "linear-gradient(to right, #BFD7ED, #F7D1BA, #DCC7FF)",
        "hero-dark": "linear-gradient(to right, #0D0B33, #7A3FFF, #15F3FF)",
      }),
    },
  },
  plugins: [require("tailwindcss-animate")],
};
