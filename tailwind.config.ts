import type { Config } from "tailwindcss";

// Design system: square corners everywhere, one type scale (12/14/16/24/32/40/56 px), IBM Plex (bundled, OFL).
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    borderRadius: { none: "0", sm: "0", DEFAULT: "0", md: "0", lg: "0", xl: "0", "2xl": "0", "3xl": "0", full: "0" },
    fontSize: {
      xs: ["12px", "16px"],
      sm: ["14px", "20px"],
      base: ["16px", "24px"],
      lg: ["16px", "24px"],
      xl: ["24px", "30px"],
      "2xl": ["24px", "30px"],
      "3xl": ["32px", "38px"],
      "4xl": ["40px", "44px"],
      "5xl": ["56px", "58px"],
    },
    extend: {
      fontFamily: {
        sans: ["IBM Plex Sans", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "Cascadia Code", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
