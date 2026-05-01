import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-poppins)", "Poppins", "sans-serif"],
        serif: ["var(--font-yatra)", "Yatra One", "cursive"],
      },
      colors: {
        saffron: "var(--saffron)",
        turmeric: "var(--turmeric)",
        "deep-red": "var(--deep-red)",
        forest: "var(--forest)",
        leaf: "var(--leaf)",
        cream: "var(--cream)",
        gold: "var(--gold)",
        whatsapp: "var(--whatsapp)",
      },
    },
  },
  plugins: [],
}

export default config
