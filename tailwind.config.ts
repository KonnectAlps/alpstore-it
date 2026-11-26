/**
 * AlpStore — Tailwind config (token del design system)
 * Separato da alpstore-web. Richiede tokens.css (variabili CSS) caricato a livello globale.
 * Tailwind v3: usare come file di config. Tailwind v4: caricare con `@config "./tailwind.config.ts";`
 * Stato: v1 — 23/11/2026.
 */
import type { Config } from "tailwindcss";

const config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    screens: {
      // mobile < 640 (default), tablet 640–1023, desktop 1024–1439, large ≥ 1440
      tablet: "640px",
      desktop: "1024px",
      large: "1440px",
    },
    extend: {
      colors: {
        paper: { DEFAULT: "var(--color-paper)", warm: "var(--color-paper-warm)" },
        ink: "var(--color-ink)",
        surface: { light: "var(--color-surface-light)", "light-active": "var(--color-surface-light-active)", dark: "var(--color-surface-dark)" },
        muted: { DEFAULT: "var(--color-text-muted)", dark: "var(--color-text-muted-dark)" },
        field: "var(--color-field-border)",
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          active: "var(--color-primary-active)",
          foreground: "var(--color-on-primary)",
        },
        svc: {
          iot: { DEFAULT: "var(--svc-iot)", soft: "var(--svc-iot-soft)" },
          cyber: { DEFAULT: "var(--svc-cyber)", soft: "var(--svc-cyber-soft)" },
          conn: { DEFAULT: "var(--svc-conn)", soft: "var(--svc-conn-soft)" },
          wireless: { DEFAULT: "var(--svc-wireless)", soft: "var(--svc-wireless-soft)" },
        },
        state: {
          error: "var(--color-error)",
          "error-text": "var(--color-error-text)",
          "error-on-dark": "var(--color-error-on-dark)",
          "success-text": "var(--color-success-text)",
        },
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "Roboto", "system-ui", "sans-serif"],
        display: ['"Big Shoulders Display"', "var(--font-big-shoulders)", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["var(--text-h1)", { lineHeight: "1.2", fontWeight: "700" }],
        h2: ["var(--text-h2)", { lineHeight: "1.2", fontWeight: "700" }],
        h3: ["var(--text-h3)", { lineHeight: "1.2", fontWeight: "700" }],
        h4: ["var(--text-h4)", { lineHeight: "1.2", fontWeight: "700" }],
        h5: ["var(--text-h5)", { lineHeight: "1.2", fontWeight: "700" }],
        lead: ["var(--text-lead)", { lineHeight: "1.4" }],
        body: ["var(--text-body)", { lineHeight: "1.5" }],
        small: ["var(--text-small)", { lineHeight: "1.5" }],
      },
      spacing: {
        // base 4 px; la scala completa è in tokens.css
        3: "0.75rem",
        6: "1.5rem",
        12: "3rem",
        16: "4rem",
        24: "6rem",
        32: "8rem",
        tile: "var(--tile-gap)",
        gutter: "var(--grid-gutter)",
        margin: "var(--grid-margin)",
        section: "var(--section-y)",
        "section-tight": "var(--section-y-tight)",
        target: "var(--target-min)",
      },
      maxWidth: { grid: "var(--grid-max)" },
      height: { control: "var(--control-h)", "control-mobile": "var(--control-h-mobile)" },
      minHeight: { target: "var(--target-min)" },
      minWidth: { target: "var(--target-min)" },
      gridTemplateColumns: { 12: "repeat(12, minmax(0, 1fr))" },
      borderRadius: {
        tile: "var(--radius-tile)",
        card: "var(--radius-card)",
        button: "var(--radius-button)",
        field: "var(--radius-field)",
        pill: "var(--radius-pill)",
      },
      boxShadow: { float: "var(--shadow-float)" },
      transitionTimingFunction: { out: "var(--ease-out)" },
      transitionDuration: { fast: "var(--dur-fast)", base: "var(--dur-base)", slow: "var(--dur-slow)" },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
