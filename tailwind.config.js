/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  safelist: [
    {
      pattern: /(bg|text|border)-(verde|campo|ambar|terra)/,
      variants: ["hover", "group-hover"],
    },
    {
      pattern: /bg-(verde|campo|ambar|terra)\/(10|12|15|20|30)/,
    },
    "bg-verde-light",
    "bg-campo-light",
    "bg-ambar-light",
    "bg-terra-light",
    "text-verde",
    "text-campo",
    "text-ambar",
    "text-terra",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Outfit", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#1A2218",
        subtle: "#4A5348",
        verde: { DEFAULT: "#2F6B4F", light: "#E8F2EC" },
        campo: { DEFAULT: "#5B7C3E", light: "#EEF3E8" },
        ambar: { DEFAULT: "#C17A2E", light: "#F8F0E6" },
        terra: { DEFAULT: "#6B4F3A", light: "#F3EDE8" },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(26,34,24,0.06)",
        hover: "0 24px 50px rgba(26,34,24,0.12)",
        glass: "0 8px 32px rgba(26,34,24,0.08)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-40px) scale(1.1)" },
          "66%": { transform: "translate(-20px,20px) scale(0.95)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        blob: "blob 18s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
