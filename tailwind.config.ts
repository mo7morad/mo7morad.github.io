import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-display)", "Georgia", "Cambria", "serif"],
        editorial: ["var(--font-instrument)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        elevated: "var(--bg-elevated)",
        elevatedSoft: "var(--bg-elevated-soft)",
        nav: "var(--bg-nav)",
        band: "var(--bg-band)",
        borderSubtle: "var(--border-subtle)",
        borderStrong: "var(--border-strong)",
        inkPrimary: "var(--text-primary)",
        inkSecondary: "var(--text-secondary)",
        inkMuted: "var(--text-muted)",
        accent: "var(--accent)",
        accentHover: "var(--accent-hover)",
        accentInk: "var(--accent-ink)",
        accentSoft: "var(--accent-soft)",
        accentUnderline: "var(--accent-underline)",
        accentWarm: "var(--accent-warm)",
        accentWarmSoft: "var(--accent-warm-soft)",
        statusSuccess: "var(--status-success)",
        statusWarning: "var(--status-warning)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(44, 36, 28, 0.04), 0 10px 28px -16px rgba(44, 36, 28, 0.09)",
        "card-dark": "0 1px 0 rgba(255, 255, 255, 0.06) inset, 0 24px 48px -24px rgba(0, 0, 0, 0.8)",
        device: "0 24px 60px -18px rgba(0, 0, 0, 0.42)",
      },
    },
  },
  plugins: [],
};

export default config;
