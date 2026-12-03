// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        royal:  { DEFAULT: "#0A1F44", 50:"#EEF2F9", 700:"#0A1F44", 900:"#061530" },
        gold:   { DEFAULT: "#D4AF37", light:"#E8CE7A", dark:"#A8871F" },
        cyan:   { DEFAULT: "#00B4D8", light:"#66D3E9", dark:"#007C97" },
        amber:  { DEFAULT: "#FFB703" },
        ink:    { DEFAULT:"#111827", soft:"#4B5563", faint:"#9CA3AF" },
        surface:{ DEFAULT:"#FFFFFF", muted:"#F7F8FB", line:"#E5E7EB" },
        success:"#0F9D58", warning:"#F59E0B", danger:"#DC2626",
      },
      fontFamily: {
        display: ["Poppins", "system-ui", "sans-serif"], // headings / hero
        body:    ["Inter", "system-ui", "sans-serif"],   // body / UI
      },
      borderRadius: { xl2: "1.25rem" },
      boxShadow: {
        card: "0 1px 2px rgba(10,31,68,.06), 0 8px 24px -8px rgba(10,31,68,.12)",
        lift: "0 12px 32px -12px rgba(10,31,68,.28)",
      },
      maxWidth: { content: "1200px" },
    },
  },
  plugins: [],
};
