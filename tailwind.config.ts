import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        oven: {
          black: "#0A0705",
          dark: "#141009",
          card: "#1C1610",
          border: "#2E2418",
          muted: "#3D3020",
          text: "#EDE0C4",
          secondary: "#8A7560",
          red: "#C93B2A",
          gold: "#D4A843",
          ember: "#E8672A",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
