/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0d0f14",
        surface: "#12141b",
        card: "#161922",
        border: "#232733",
        accent: "#5b87c7",
        "accent-soft": "#73a3de",
        "accent-glow": "#9dc0ea",
        warm: "#e8955a",
        muted: "#8b8fa0",
        heading: "#f2f3f7",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "aurora": "aurora 10s ease-in-out infinite",
        "spin-slow": "spin-slow 30s linear infinite",
      },
    },
  },
  plugins: [],
};
