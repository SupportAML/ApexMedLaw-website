/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
        display: ['Newsreader', 'Georgia', 'serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        navy: {
          DEFAULT: "#0E2A30",
          50: "#173A41",
          100: "#0E2A30",
        },
        electric: {
          DEFAULT: "#0E5A5F",
          50: "#E7F0EF",
          100: "#0E5A5F",
        },
        brass: {
          light: "#D2B27A",
          DEFAULT: "#8A6428",
          50: "#F4EEE1",
        },
        teal: {
          DEFAULT: "#0E5A5F",
          50: "#E7F0EF",
          100: "#0E5A5F",
        },
        clinical: {
          DEFAULT: "#F5F6F4",
          50: "#FFFFFF",
          100: "#F5F6F4",
          200: "#DDE2DF",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        '3xl': '0.75rem',
        '4xl': '0.875rem',
        '2xl': '0.625rem',
        xl: "0.5rem",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 3px)",
        xs: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        xs: "0 1px 1px 0 rgb(14 42 48 / 0.04)",
        sm: "0 1px 2px 0 rgb(14 42 48 / 0.06)",
        DEFAULT: "0 1px 3px 0 rgb(14 42 48 / 0.08)",
        md: "0 2px 6px -1px rgb(14 42 48 / 0.08)",
        lg: "0 6px 16px -4px rgb(14 42 48 / 0.10)",
        xl: "0 10px 24px -6px rgb(14 42 48 / 0.12)",
        '2xl': "0 14px 32px -8px rgb(14 42 48 / 0.14)",
        card: "0 1px 2px rgb(14 42 48 / 0.05)",
        'card-hover': "0 6px 18px -6px rgb(14 42 48 / 0.14)",
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 4.6vw, 4.25rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        'display-lg': ['clamp(2rem, 3.4vw, 3.1rem)', { lineHeight: '1.08', letterSpacing: '-0.012em' }],
        'display-md': ['clamp(1.65rem, 2.4vw, 2.4rem)', { lineHeight: '1.12', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.4rem, 1.9vw, 1.85rem)', { lineHeight: '1.2', letterSpacing: '-0.005em' }],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
