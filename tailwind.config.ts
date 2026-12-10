import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#161514",
          50: "#F6F5F4",
          100: "#E7E4E0",
          200: "#CFC9C1",
          300: "#B2A89C",
          400: "#918577",
          500: "#73685C",
          600: "#5B5248",
          700: "#474039",
          800: "#262320",
          900: "#161514",
          950: "#0D0C0B",
        },
        gold: {
          DEFAULT: "#C5A059",
          50: "#FAF6EC",
          100: "#F3EBD3",
          200: "#E6D5A6",
          300: "#D7BC76",
          400: "#C5A059",
          500: "#B0873E",
          600: "#916B30",
          700: "#735228",
          800: "#5D4224",
          900: "#4D3721",
        },
        warm: {
          DEFAULT: "#FAF8F5",
          50: "#FDFCFA",
          100: "#FAF8F5",
          200: "#F2EDE4",
          300: "#E5DDD0",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
