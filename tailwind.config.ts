import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "eco-green": { DEFAULT: "#2E7D32", light: "#E8F5E9", 50: "#F1F8E9" },
        "earth-brown": { DEFAULT: "#795548", light: "#EFEBE9" },
        "sky-blue": { DEFAULT: "#0288D1", light: "#E1F5FE" },
        "sun-yellow": { DEFAULT: "#F9A825", light: "#FFFDE7" },
        "danger-red": { DEFAULT: "#C62828", light: "#FFEBEE" },
        surface: "#F5F7F5",
      },
      animation: {
        "float": "float 3s ease-in-out infinite",
        "pulse-eco": "pulse-eco 2s ease-in-out infinite",
        "leaf-fall": "leaf-fall 4s ease-in-out infinite",
        "grow": "grow 0.6s ease-out",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        "pulse-eco": { "0%,100%": { boxShadow: "0 0 0 0 rgba(46,125,50,0.4)" }, "50%": { boxShadow: "0 0 0 20px rgba(46,125,50,0)" } },
        "leaf-fall": { "0%": { transform: "translateY(-20px) rotate(0deg)", opacity: "0" }, "50%": { opacity: "1" }, "100%": { transform: "translateY(20px) rotate(360deg)", opacity: "0" } },
        grow: { from: { transform: "scale(0)" }, to: { transform: "scale(1)" } },
      },
    },
  },
  plugins: [],
};
export default config;
