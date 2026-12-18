/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F8FC",
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#172033",
          muted: "#64748B",
        },
        line: "#E8EAF2",
        brand: {
          50: "#F0EEFF",
          100: "#E4E0FF",
          200: "#CBC3FF",
          300: "#ABA0FF",
          400: "#8B7FFF",
          500: "#7469FF",
          600: "#635BFF",
          700: "#5046E5",
          800: "#4037C2",
          900: "#352E99",
        },
        accent: {
          DEFAULT: "#0EA5A4",
          soft: "#E9F9F4",
        },
        soft: {
          lavender: "#F0EEFF",
          blue: "#EEF5FF",
          mint: "#E9F9F4",
          pink: "#FFF0F5",
        },
        navy: {
          950: "#172033",
          900: "#172033",
          800: "#24304A",
          700: "#334155",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        display: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        xs: ["0.84rem", { lineHeight: "1.5" }],
        sm: ["0.95rem", { lineHeight: "1.6" }],
        base: ["1.06rem", { lineHeight: "1.65" }],
        lg: ["1.18rem", { lineHeight: "1.55" }],
      },
      boxShadow: {
        soft: "0 2px 12px -2px rgba(23, 32, 51, 0.05), 0 1px 3px -1px rgba(23, 32, 51, 0.03)",
        elevated: "0 16px 36px -12px rgba(99, 91, 255, 0.14), 0 6px 16px -4px rgba(23, 32, 51, 0.06)",
        glow: "0 10px 26px -6px rgba(99, 91, 255, 0.32)",
      },
    },
  },
  plugins: [],
};
