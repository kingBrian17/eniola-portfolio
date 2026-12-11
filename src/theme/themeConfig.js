// ============================================================
// 1. FONT STYLE CONFIGURATION (Change ACTIVE_FONT_PRESET below)
// ============================================================
export const FONT_PRESETS = {
  editorial: {
    serif: '"Cormorant Garamond", Georgia, serif',
    sans: '"Inter", system-ui, sans-serif',
  },
  classic: {
    serif: '"Playfair Display", Georgia, serif',
    sans: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  modern: {
    serif: '"Space Grotesk", system-ui, sans-serif',
    sans: '"Inter", system-ui, sans-serif',
  },
};

export const ACTIVE_FONT_PRESET = "editorial";

// ============================================================
// 2. COLOR PALETTE (Single Obsidian Black & Warm Yellow Theme)
// ============================================================
export const THEMES = {
  ash: {
    creamBg: "#16181B",
    creamElevated: "#22252A",
    ashSurface: "#111315",
    ashMid: "rgba(255, 255, 255, 0.28)",
    ashBorder: "rgba(255, 255, 255, 0.12)",
    ashCharcoal: "#0D0E10",
    ashCharcoalSoft: "#26292F",
    obsidian: "#B8B6B0",
    inkPrimary: "#FAF9F6",
    inkSecondary: "#B8B6B0",
    inkOnDark: "#FAF9F6",
    inkMutedOnDark: "#C7C5BF",
    glassFill: "rgba(26, 29, 34, 0.72)",
    glassBorder: "rgba(255, 255, 255, 0.14)",
    heroTextShadow: "none",
    statusDot: "#34D399",
    accent: "#FBBF24",
    accentSecondary: "#34D399",
    accentSoft: "rgba(251, 191, 36, 0.14)",
    pageGradient:
      "linear-gradient(to top, #0D0E10 0%, #0D0E10 62%, #33260B 84%, #785714 100%)",
    heroGradient:
      "linear-gradient(120deg, #FDE68A 0%, #FBBF24 48%, #34D399 100%)",
    badgeIcon: "#FAF9F6",
  },
};

export const DEFAULT_THEME = "ash";

function buildVarsBlock(palette, fonts) {
  return `
    --color-cream-bg: ${palette.creamBg};
    --color-cream-elevated: ${palette.creamElevated};
    --color-ash-surface: ${palette.ashSurface};
    --color-ash-mid: ${palette.ashMid};
    --color-ash-border: ${palette.ashBorder};
    --color-ash-charcoal: ${palette.ashCharcoal};
    --color-ash-charcoal-soft: ${palette.ashCharcoalSoft};
    --color-obsidian: ${palette.obsidian};
    --color-ink-primary: ${palette.inkPrimary};
    --color-ink-secondary: ${palette.inkSecondary};
    --color-ink-on-dark: ${palette.inkOnDark};
    --color-ink-muted-on-dark: ${palette.inkMutedOnDark};
    --color-glass-fill: ${palette.glassFill};
    --color-glass-border: ${palette.glassBorder};
    --hero-text-shadow: ${palette.heroTextShadow};
    --color-status-dot: ${palette.statusDot};
    --color-accent: ${palette.accent};
    --color-accent-secondary: ${palette.accentSecondary};
    --color-accent-soft: ${palette.accentSoft};
    --bg-page-gradient: ${palette.pageGradient};
    --hero-gradient: ${palette.heroGradient};
    --color-badge-icon: ${palette.badgeIcon};
    --font-serif: ${fonts.serif};
    --font-sans: ${fonts.sans};
  `;
}

export function injectThemeStylesheet(fontKey = ACTIVE_FONT_PRESET) {
  if (typeof document === "undefined") return;
  const fonts = FONT_PRESETS[fontKey] || FONT_PRESETS.editorial;
  const styleId = "portfolio-theme-variables";
  let styleEl = document.getElementById(styleId);
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }

  styleEl.textContent = `
    :root, [data-theme="ash"] {
      ${buildVarsBlock(THEMES.ash, fonts)}
    }
  `;
}

export function applyTheme(
  themeKey = DEFAULT_THEME,
  fontKey = ACTIVE_FONT_PRESET,
) {
  injectThemeStylesheet(fontKey);
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", themeKey);
  }
}
