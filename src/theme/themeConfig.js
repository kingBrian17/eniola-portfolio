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
// 2. COLOR PALETTES (Alternated by the top Navbar toggle)
// ============================================================
export const THEMES = {
  // Theme A: Ash Grey with Warm Amber & Emerald Editorial Accents
  ash: {
    creamBg: "#4E5053",
    creamElevated: "#2B2D2F",
    ashSurface: "#6B6D70",
    ashMid: "#D4D2CC",
    ashBorder: "rgba(255, 255, 255, 0.16)",
    ashCharcoal: "#1E2022",
    ashCharcoalSoft: "#323538",
    inkPrimary: "#FAF9F6",
    inkSecondary: "#D8D5CE",
    inkOnDark: "#FFFFFF",
    inkMutedOnDark: "#CFCBC2",
    glassFill: "rgba(26, 28, 30, 0.42)",
    glassBorder: "rgba(255, 255, 255, 0.18)",
    heroTextShadow: "none",
    statusDot: "#34D399",
    accent: "#FBBF24",
    accentSecondary: "#34D399",
    accentSoft: "rgba(251, 191, 36, 0.16)",
    heroGradient:
      "linear-gradient(120deg, #FDE68A 0%, #FBBF24 48%, #34D399 100%)",
    badgeIcon: "#FBBF24",
  },

  // Theme B: Warm Burlywood, Forest Emerald Accents & High-Contrast Umber Borders
  cream: {
    creamBg: "#DEB887", // Primary: Warm Burlywood Canvas
    creamElevated: "#F5EBE0", // Elevated Warm Alabaster (Inputs & Tags)
    ashSurface: "#C49660", // Toasted Walnut Surface (Footer)
    ashMid: "rgba(62, 39, 18, 0.62)", // Distinct Roasted-Umber SVG Arch Lines
    ashBorder: "rgba(62, 39, 18, 0.28)", // Crisp Roasted-Umber Section Dividers
    ashCharcoal: "#14532D", // Deep Forest Emerald (Buttons, Badges & Arch)
    ashCharcoalSoft: "#0F3F22", // Deep Botanical Hover State
    inkPrimary: "#16100B", // Deep Espresso-Black Primary Text
    inkSecondary: "#2F2318", // Rich Roasted-Umber Body Copy
    inkOnDark: "#FAF6F0", // Warm Alabaster Text on Emerald
    inkMutedOnDark: "#D1E7DD", // Soft Sage-White Subtext Inside Arch
    glassFill: "rgba(248, 240, 227, 0.84)", // Crisp Frosted Parchment Cards
    glassBorder: "rgba(82, 53, 24, 0.38)", // Distinct Espresso-Bronze Card Borders
    heroTextShadow: "none",
    statusDot: "#15803D", // Forest Green Live Pulse Dot
    accent: "#14532D", // Forest Emerald Eyebrows, [01] & Signature
    accentSecondary: "#7C2D12", // Deep Terracotta-Mahogany Secondary Accent
    accentSoft: "rgba(20, 83, 45, 0.12)", // Soft Botanical Pointer Glow
    heroGradient:
      "linear-gradient(120deg, #14532D 0%, #0F766E 55%, #78350F 100%)",
    badgeIcon: "#FAF6F0", // High-Contrast Alabaster Icon on Emerald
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
    [data-theme="cream"] {
      ${buildVarsBlock(THEMES.cream, fonts)}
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
