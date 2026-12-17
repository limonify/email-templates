import type { EmailColorMode, EmailTheme } from "./types.js";

/**
 * Default themes are the resolved limonify palette, produced by the same
 * parser that reads a project's own stylesheet - so rendering with no
 * `themeCssPath` configured matches rendering with one.
 *
 * The source is the app-level cascade, not the package defaults on their own:
 * `@limonify/ui/styles.css` supplies the full token set (--radius,
 * --font-sans, the status families) and the app stylesheet then overrides the
 * neutrals to a chromaless grey scale and `--secondary` to violet. Reading
 * only the package would give the blue-tinted greys the apps do not ship.
 *
 * Token -> field mapping (see `parseCssTheme`):
 *   primary           <- --primary
 *   primaryForeground <- --primary-foreground
 *   background        <- --background
 *   surface / muted   <- --background-muted
 *   surfaceBorder     <- --border
 *   foreground        <- --foreground-intense
 *   mutedForeground   <- --foreground-muted
 *   accent            <- --secondary-emphasis (rendered as text)
 *   accentForeground  <- --secondary-foreground
 *   radius            <- --radius (0.875rem, pinned to px for mail clients)
 *   fontFamily        <- --font-sans
 *
 * Keep these in sync with the stylesheet: `parseCssFile(<app styles.css>,
 * mode)` must reproduce them field for field.
 */

export const defaultLimonifyDarkTheme: EmailTheme = {
  name: "limonify-dark",
  primary: "#ffffff",
  primaryForeground: "#171717",
  background: "#0a0a0a",
  frame: "#141416",
  surfaceSubtle: "#121212",
  surfaceStrong: "#262626",
  borderMuted: "#171717",
  bodyForeground: "#d4d4d4",
  primarySubtle: "#171717",
  primarySoft: "#262626",
  tones: {
    secondary: {
      subtle: "#171123",
      soft: "#24183b",
      fill: "#c4b4ff",
      fillForeground: "#0a0a0a",
      text: "#a684ff",
    },
    success: {
      subtle: "#091c16",
      soft: "#082e21",
      fill: "#5ee9b5",
      fillForeground: "#030712",
      text: "#00d492",
    },
    warning: {
      subtle: "#231409",
      soft: "#3b1d08",
      fill: "#ffb86a",
      fillForeground: "#030712",
      text: "#ff8904",
    },
    error: {
      subtle: "#220d0e",
      soft: "#3a1113",
      fill: "#ffa2a2",
      fillForeground: "#030712",
      text: "#ff6467",
    },
    info: {
      subtle: "#091a21",
      soft: "#082939",
      fill: "#74d4ff",
      fillForeground: "#030712",
      text: "#00bcff",
    },
  },
  surface: "#171717",
  surfaceBorder: "#262626",
  foreground: "#ffffff",
  muted: "#171717",
  mutedForeground: "#a1a1a1",
  accent: "#8e51ff",
  accentForeground: "#0a0a0a",
  radius: "14px",
  fontFamily:
    "ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'",
  cardStyle: "double-frame",
};

export const defaultLimonifyLightTheme: EmailTheme = {
  name: "limonify-light",
  primary: "#171717",
  primaryForeground: "#ffffff",
  background: "#ffffff",
  frame: "#f8f8fa",
  surfaceSubtle: "#fafafa",
  surfaceStrong: "#e5e5e5",
  borderMuted: "#f5f5f5",
  bodyForeground: "#525252",
  primarySubtle: "#f5f5f5",
  primarySoft: "#e5e5e5",
  tones: {
    secondary: {
      subtle: "#f4eeff",
      soft: "#e8dcff",
      fill: "#ddd6ff",
      fillForeground: "#0a0a0a",
      text: "#7f22fe",
    },
    success: {
      subtle: "#e6f8f2",
      soft: "#ccf2e5",
      fill: "#a4f4cf",
      fillForeground: "#030712",
      text: "#009966",
    },
    warning: {
      subtle: "#fff0e6",
      soft: "#ffe1cc",
      fill: "#ffd6a7",
      fillForeground: "#030712",
      text: "#f54900",
    },
    error: {
      subtle: "#ffeaeb",
      soft: "#fed5d7",
      fill: "#ffc9c9",
      fillForeground: "#030712",
      text: "#e7000b",
    },
    info: {
      subtle: "#e6f6fe",
      soft: "#ccedfd",
      fill: "#b8e6fe",
      fillForeground: "#030712",
      text: "#0084d1",
    },
  },
  surface: "#f5f5f5",
  surfaceBorder: "#e5e5e5",
  foreground: "#171717",
  muted: "#f5f5f5",
  mutedForeground: "#737373",
  accent: "#8e51ff",
  accentForeground: "#0a0a0a",
  radius: "14px",
  fontFamily:
    "ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'",
  cardStyle: "double-frame",
};

/** Light, and dark for readers whose mail client is dark. */
export const defaultLimonifyAutoTheme: EmailTheme = {
  ...defaultLimonifyLightTheme,
  dark: defaultLimonifyDarkTheme,
};

export function defaultThemeFor(mode: EmailColorMode): EmailTheme {
  if (mode === "auto") return defaultLimonifyAutoTheme;
  return mode === "light"
    ? defaultLimonifyLightTheme
    : defaultLimonifyDarkTheme;
}
