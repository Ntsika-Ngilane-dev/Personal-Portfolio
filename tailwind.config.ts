import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["ui-sans-serif", "system-ui", "Segoe UI", "Inter", "Arial", "sans-serif"],
        body: ["ui-sans-serif", "system-ui", "Inter", "Arial", "sans-serif"]
      }
    },
  },
  plugins: [],
};
export default config;
