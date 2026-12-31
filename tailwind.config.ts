import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { wine: "#4a1725", ivory: "#f5f0e8", champagne: "#c9ad83" } } },
  plugins: []
};
export default config;