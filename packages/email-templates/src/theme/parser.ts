import { colord } from "colord";
import type {
  ColorTone,
  EmailColorMode,
  EmailTheme,
  ToneColors,
} from "./types.js";
import {
  defaultLimonifyDarkTheme,
  defaultLimonifyLightTheme,
} from "./defaults.js";

export function oklchToHex(l: number, c: number, h: number): string {
  const hRad = (h * Math.PI) / 180;
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;

  const rLin = +4.0767434772 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  const gLin = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  const bLin = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

  const transfer = (cLin: number) => {
    const clamped = Math.max(0, Math.min(1, cLin));
    return clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  };

  const r = Math.round(transfer(rLin) * 255);
  const g = Math.round(transfer(gLin) * 255);
  const bVal = Math.round(transfer(bLin) * 255);

  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${bVal.toString(16).padStart(2, "0")}`;
}

/** Reads `10%` or `0.1`; a colour without an alpha is opaque. */
function parseAlpha(value: string | undefined): number {
  if (!value) return 1;
  const amount = Number.parseFloat(value);
  if (!Number.isFinite(amount)) return 1;
  return Math.max(0, Math.min(1, value.endsWith("%") ? amount / 100 : amount));
}

/**
 * Any CSS colour as an opaque hex. Mail clients are unreliable with alpha, so
 * a translucent colour is laid over `backdrop` - the surface it sits on -
 * rather than losing its alpha and turning solid.
 */
export function parseCssColorToHex(
  str: string,
  backdrop = "#ffffff",
): string | null {
  if (!str) return null;
  const cleaned = str.replace(/var\([^)]+\)/g, "").trim() || str;

  const oklchMatch = cleaned.match(
    /oklch\(\s*([\d.]+)(%?)\s+([\d.]+)%?\s+([\d.]+|none)(?:deg)?(?:\s*\/\s*([\d.]+%?))?\s*\)/i,
  );
  if (oklchMatch) {
    const lightness = parseFloat(oklchMatch[1]!);
    const hex = oklchToHex(
      oklchMatch[2] || lightness > 1 ? lightness / 100 : lightness,
      parseFloat(oklchMatch[3]!),
      parseFloat(oklchMatch[4]!) || 0,
    );
    return flatten(hex, parseAlpha(oklchMatch[5]), backdrop);
  }

  const color = colord(cleaned);
  if (!color.isValid()) return null;
  return flatten(color.alpha(1).toHex(), color.alpha(), backdrop);
}

function flatten(hex: string, alpha: number, backdrop: string): string {
  if (alpha >= 1) return hex;
  const top = colord(hex).toRgb();
  const under = colord(backdrop).toRgb();
  const channel = (a: number, b: number) =>
    Math.round(a * alpha + b * (1 - alpha));
  return colord({
    r: channel(top.r, under.r),
    g: channel(top.g, under.g),
    b: channel(top.b, under.b),
  }).toHex();
}

/** @internal - shared with `parser-node.ts`. */
export function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function isBaseSelector(selector: string): boolean {
  return (
    selector === ":root" ||
    selector === ".light" ||
    /^\[data-theme=["']?light["']?\]$/.test(selector)
  );
}

function isDarkSelector(selector: string): boolean {
  return (
    selector === ".dark" || /^\[data-theme=["']?dark["']?\]$/.test(selector)
  );
}

/**
 * Collect `--var: value` declarations from every rule whose selector list is
 * accepted. Selectors are matched exactly, so a compiled Tailwind rule like
 * `.dark\:bg-red:is(.dark *)` never passes for `.dark`.
 */
function collectVars(
  css: string,
  accept: (selectors: string[]) => boolean,
): Map<string, string> {
  const vars = new Map<string, string>();
  // `[^{}]*` cannot cross a brace, so group 1 is always the text between the
  // previous brace and this one - i.e. the selector of a leaf rule.
  const blockRegex = /([^{}]*)\{([^{}]*)\}/g;
  let block: RegExpExecArray | null;

  while ((block = blockRegex.exec(css)) !== null) {
    const selectors = (block[1] ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!accept(selectors)) continue;

    // The trailing `;` is optional - minified stylesheets drop it on the
    // last declaration of a block.
    const varRegex = /--([a-zA-Z0-9_-]+)\s*:\s*([^;]+)(?:;|$)/g;
    let decl: RegExpExecArray | null;
    while ((decl = varRegex.exec(block[2] ?? "")) !== null) {
      const key = decl[1]?.trim();
      // Values may wrap across lines (e.g. a long --font-sans stack).
      const val = decl[2]?.replace(/\s+/g, " ").trim();
      if (key && val) {
        vars.set(key, val);
      }
    }
  }

  return vars;
}

/**
 * Normalise a CSS length for inline email styles. rem is unreliable across
 * mail clients, so it is pinned to px at the 16px root default.
 */
function toEmailLength(value: string, fallbackValue: string): string {
  const trimmed = value.trim();

  const rem = trimmed.match(/^([\d.]+)rem$/i);
  if (rem?.[1]) return `${Math.round(parseFloat(rem[1]) * 16)}px`;
  if (/^[\d.]+px$/i.test(trimmed)) return trimmed;
  if (/^[\d.]+$/.test(trimmed)) return `${trimmed}px`;

  // calc(), clamp(), var() chains and friends cannot be resolved statically.
  return fallbackValue;
}

export function parseCssTheme(
  cssContent: string,
  mode: EmailColorMode = "dark",
): EmailTheme {
  if (mode === "auto") {
    return {
      ...parseCssTheme(cssContent, "light"),
      dark: parseCssTheme(cssContent, "dark"),
    };
  }
  const fallback =
    mode === "dark" ? defaultLimonifyDarkTheme : defaultLimonifyLightTheme;

  // Comments first: a stylesheet header that documents an override with
  // `:root { --color-primary: ... }` would otherwise be read as the real
  // token block, and every token would silently fall back.
  const css = stripComments(cssContent);

  // `:root` / `.light` carries the full token set; `.dark` only redefines what
  // differs. Dark mode is therefore the base with the dark block layered over
  // it - reading `.dark` alone drops root-only tokens like --radius.
  const vars = collectVars(css, (selectors) => selectors.some(isBaseSelector));
  if (mode === "dark") {
    const darkVars = collectVars(css, (selectors) =>
      selectors.some(isDarkSelector),
    );
    for (const [key, val] of darkVars) {
      vars.set(key, val);
    }
  }

  // `--primary: var(--violet-500)` reads as the colour it points at.
  const read = (key: string, depth = 0): string | undefined => {
    const value = vars.get(key);
    const reference = value?.match(/^var\(\s*--([\w-]+)\s*(?:,\s*(.+))?\)$/);
    if (!reference || depth > 8) return value;
    return read(reference[1]!, depth + 1) ?? reference[2];
  };

  const find = (keys: string[], backdrop?: string): string | undefined => {
    for (const key of keys) {
      const value = read(key);
      const hex = value && parseCssColorToHex(value, backdrop);
      if (hex) return hex;
    }
    return undefined;
  };
  const toHex = (
    keys: string[],
    defaultHex: string,
    backdrop?: string,
  ): string => find(keys, backdrop) ?? defaultHex;

  const background = toHex(
    ["background", "bg", "background-subtle"],
    fallback.background,
  );
  const canvas = find(["canvas"]);

  const tones: Partial<Record<ColorTone, ToneColors>> = {};
  for (const tone of [
    "secondary",
    "success",
    "warning",
    "error",
    "info",
  ] as const) {
    const base = fallback.tones?.[tone] as ToneColors;
    tones[tone] = {
      subtle: toHex([`${tone}-subtle`], base.subtle, background),
      soft: toHex([`${tone}-soft`], base.soft, background),
      fill: toHex([`${tone}-muted`, tone], base.fill, background),
      fillForeground: toHex([`${tone}-foreground`], base.fillForeground),
      text: toHex(
        // The intense step is the one dark enough to read on white; on a dark
        // page the strong step is the one light enough.
        mode === "dark"
          ? [`${tone}-strong`, `${tone}-emphasis`]
          : [`${tone}-intense`, `${tone}-emphasis`],
        base.text,
      ),
    };
  }

  const radius = read("radius") || read("border-radius");
  const fontSans = vars.get("font-sans");

  return {
    name: `limonify-${mode}`,
    primary: toHex(["primary", "brand", "accent-color"], fallback.primary),
    primaryForeground: toHex(
      ["primary-foreground", "brand-foreground"],
      fallback.primaryForeground,
    ),
    background,
    ...(canvas ? { canvas } : {}),
    frame: find(["background-soft"], canvas ?? background),
    surfaceSubtle: find(["background-subtle"], background),
    surfaceStrong: find(["background-strong"], background),
    borderMuted: find(["border-muted"], background),
    bodyForeground: find(["foreground"], background),
    primarySubtle: find(["primary-subtle"], background),
    primarySoft: find(["primary-soft"], background),
    tones,
    surface: toHex(
      ["card", "surface", "background-muted", "background-subtle", "popover"],
      fallback.surface,
      background,
    ),
    surfaceBorder: toHex(
      ["border", "card-border", "border-strong"],
      fallback.surfaceBorder,
      background,
    ),
    foreground: toHex(
      ["foreground-intense", "foreground", "foreground-strong", "text"],
      fallback.foreground,
    ),
    muted: toHex(
      ["background-muted", "muted", "secondary"],
      fallback.muted,
      background,
    ),
    mutedForeground: toHex(
      [
        "foreground-muted",
        "muted-foreground",
        "foreground-subtle",
        "text-muted",
      ],
      fallback.mutedForeground,
    ),
    // `accent` is rendered as a foreground (the code in CodeBox, the
    // GradientGlow stroke), so it resolves to the `-emphasis` tier - the one
    // the design system itself uses for coloured text. The plain `-secondary`
    // tier is a fill meant to sit *under* text and is far too light to read
    // against a muted background.
    accent: toHex(
      ["accent", "brand", "secondary-emphasis", "secondary"],
      fallback.accent,
    ),
    accentForeground: toHex(
      ["accent-foreground", "secondary-foreground"],
      fallback.accentForeground,
    ),
    radius: radius ? toEmailLength(radius, fallback.radius) : fallback.radius,
    // Compiled stylesheets quote family names with `"`, which would be
    // escaped to `&quot;` inside an inline style attribute - normalise to `'`.
    // A bare `var(...)` is an unresolvable self-reference, not a stack.
    fontFamily:
      fontSans && !fontSans.startsWith("var(")
        ? fontSans.replace(/"/g, "'")
        : fallback.fontFamily,
    cardStyle: "double-frame",
  };
}
