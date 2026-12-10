/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
      colors: {
        cream: "var(--color-cream-bg)",
        "cream-card": "var(--color-cream-elevated)",
        ash: "var(--color-ash-surface)",
        "ash-mid": "var(--color-ash-mid)",
        "ash-line": "var(--color-ash-border)",
        charcoal: "var(--color-ash-charcoal)",
        "charcoal-soft": "var(--color-ash-charcoal-soft)",
        ink: "var(--color-ink-primary)",
        "ink-muted": "var(--color-ink-secondary)",
        "ink-light": "var(--color-ink-on-dark)",
        "ink-light-muted": "var(--color-ink-muted-on-dark)",
        glass: "var(--color-glass-fill)",
        "glass-border": "var(--color-glass-border)",
        status: "var(--color-status-dot)",
      },
    },
  },
  plugins: [],
};
