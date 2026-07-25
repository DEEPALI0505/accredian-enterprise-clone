/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F1729",
        paper: "#F7F6F1",
        primary: {
          DEFAULT: "#1E3A5F",
          light: "#2D5280",
          dark: "#132840",
        },
        accent: {
          DEFAULT: "#C9A227",
          light: "#E0C05A",
          dark: "#9C7D19",
        },
        support: {
          DEFAULT: "#4C7A6E",
          light: "#6B998C",
        },
        muted: "#5B6472",
        line: "#E4E1D7",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "seal-ring": "repeating-conic-gradient(from 0deg, #C9A227 0deg 8deg, transparent 8deg 16deg)",
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};
