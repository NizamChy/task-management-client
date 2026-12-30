import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const color = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "selector",
  theme: {
    extend: {
      fontFamily: { sans: ["Schibsted Grotesk Variable", "system-ui", "sans-serif"] },
      colors: {
        background: color("background"),
        foreground: color("foreground"),
        card: color("card"),
        border: color("border"),
        input: color("input"),
        ring: color("ring"),
        muted: { DEFAULT: color("muted"), foreground: color("muted-foreground") },
        todo: color("todo"),
        ongoing: color("ongoing"),
        completed: color("completed"),
        primary: { DEFAULT: color("primary"), foreground: color("primary-foreground") },
        destructive: { DEFAULT: color("destructive"), foreground: color("destructive-foreground") },
      },
    },
  },
  plugins: [animate],
} satisfies Config;
