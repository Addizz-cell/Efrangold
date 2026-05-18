/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"] },
      colors: {
        brand: {
          blue: "#0b2a5b",
          blueDark: "#081f44",
          green: "#1aa363",
          yellow: "#facc15",
        },
      },
      boxShadow: {
        glow: "0 20px 60px -20px rgba(26,163,99,0.45)",
        card: "0 10px 30px -12px rgba(11,42,91,0.18)",
      },
      backgroundImage: {
        "gradient-hero": "linear-gradient(135deg, rgba(11,42,91,0.92), rgba(8,31,68,0.78))",
        "gradient-sun": "linear-gradient(135deg, #facc15, #f97316)",
      },
      keyframes: {
        "float-y": { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        "fade-up": { from: { opacity: 0, transform: "translateY(16px)" }, to: { opacity: 1, transform: "translateY(0)" } },
      },
      animation: {
        float: "float-y 3s ease-in-out infinite",
        "fade-up": "fade-up 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};
