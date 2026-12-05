import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { rose: { 950: "#65243f" }, cream: "#fffaf0" }, fontFamily: { pixel: ["var(--font-pixel)", "monospace"], sans: ["var(--font-nunito)", "sans-serif"] } } }, plugins: [],
};
export default config;
