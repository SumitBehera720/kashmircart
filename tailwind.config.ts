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
        primary: {
          DEFAULT: "#7F366E", // Dark Magenta / Purple
          light: "#ffedfa",
          dark: "#6e2b5a",
        },
        secondary: {
          DEFAULT: "#C14140", // Share Red / Coral
          light: "#F0E0DC",
        },
        accent: {
          DEFAULT: "#E6BC68", // Golden
          cyan: "#cfdfef",
          blue: "#26346e",
        },
        surface: {
          DEFAULT: "#FCF3E5", // Pale Orange background
          light: "#FFFFFF",
          dark: "#F5F5F5",
        },
        charcoal: {
          DEFAULT: "#333333",
          light: "#4A4A4A",
        }
      },
      fontFamily: {
        sans: ["var(--font-rubik)", "sans-serif"],
        display: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'bounce-soft': 'bounce-soft 2s infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(-5%)', animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)' },
          '50%': { transform: 'translateY(0)', animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
