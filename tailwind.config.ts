import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // GMCKS Urja logo theme: deep purple (#580088), golden yellow, magenta
        urja: {
          50: "#f5efff",
          100: "#ebe0ff",
          200: "#d9c4ff",
          300: "#b88cff",
          400: "#9a5ce8",
          500: "#7c3aed",
          600: "#6b21d4",
          700: "#580088",
          800: "#4a0072",
          900: "#3d005c",
          950: "#1f002e",
        },
        gold: {
          50: "#fffbeb",
          100: "#fff4c4",
          200: "#ffe066",
          300: "#ffd700",
          400: "#e6c200",
          500: "#ccac00",
        },
        magenta: {
          400: "#ff00ff",
          500: "#e600e6",
          600: "#d200d2",
        },
        calm: {
          white: "#faf9fc",
          cream: "#f5f3f8",
          lavender: "#e9e0f5",
          mist: "#d4cce8",
        },
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        serif: ["Georgia", "serif"],
      },
      backgroundImage: {
        "gradient-calm": "linear-gradient(180deg, #faf9fc 0%, #f5efff 40%, #ebe0ff 100%)",
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(88, 0, 136, 0.12), 0 10px 20px -2px rgba(88, 0, 136, 0.06)",
        calm: "0 4px 20px -2px rgba(88, 0, 136, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
