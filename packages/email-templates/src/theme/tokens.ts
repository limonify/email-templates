import { colord } from "colord";
import type * as React from "react";
import type { ColorTone, EmailTheme, ToneColors } from "./types.js";
import {
  defaultLimonifyDarkTheme,
  defaultLimonifyLightTheme,
} from "./defaults.js";

/**
 * Every colour a component may use, by its role. Components never read the
 * theme's fields or write a hex value themselves: they ask {@link paint} for a
 * role, which is what keeps light, dark and custom palettes consistent.
 */
export type TokenName =
  | "canvas"
  | "frame"
  | "card"
  | "surface"
  | "muted"
  | "strong"
  | "border"
  | "border-muted"
  | "intense"
  | "body"
  | "muted-fg"
  | "accent"
  | "primary"
  | "primary-fg"
  | "primary-subtle"
  | "primary-soft"
  | `${ColorTone}-${"subtle" | "soft" | "fill" | "fill-fg" | "text"}`;

export type EmailTokens = Record<TokenName, string>;

const TONES: ReadonlyArray<ColorTone> = [
  "secondary",
  "success",
  "warning",
  "error",
  "info",
];

/** `amount` of `top` over `bottom`, as an opaque colour. */
export function mixColors(top: string, bottom: string, amount: number): string {
  const a = colord(top).toRgb();
  const b = colord(bottom).toRgb();
  const channel = (x: number, y: number) =>
    Math.round(x * amount + y * (1 - amount));
  return colord({
    r: channel(a.r, b.r),
    g: channel(a.g, b.g),
    b: channel(a.b, b.b),
  }).toHex();
}

export function isDarkTheme(theme: EmailTheme): boolean {
  return colord(theme.background).brightness() < 0.5;
}

const cache = new WeakMap<EmailTheme, EmailTokens>();

/** The theme's colours by role, the missing ones mixed from the others. */
export function resolveTokens(theme: EmailTheme): EmailTokens {
  const known = cache.get(theme);
  if (known) return known;

  const base = isDarkTheme(theme)
    ? defaultLimonifyDarkTheme
    : defaultLimonifyLightTheme;
  const canvas = theme.canvas ?? theme.background;
  const tokens = {
    canvas,
    frame: theme.frame ?? mixColors(theme.surface, canvas, 0.6),
    card: theme.background,
    surface:
      theme.surfaceSubtle ?? mixColors(theme.surface, theme.background, 0.5),
    muted: theme.muted,
    strong: theme.surfaceStrong ?? theme.surfaceBorder,
    border: theme.surfaceBorder,
    "border-muted": theme.borderMuted ?? theme.surface,
    intense: theme.foreground,
    body:
      theme.bodyForeground ??
      mixColors(theme.foreground, theme.mutedForeground, 0.4),
    "muted-fg": theme.mutedForeground,
    accent: theme.accent,
    primary: theme.primary,
    "primary-fg": theme.primaryForeground,
    "primary-subtle":
      theme.primarySubtle ?? mixColors(theme.primary, theme.background, 0.1),
    "primary-soft":
      theme.primarySoft ?? mixColors(theme.primary, theme.background, 0.2),
  } as EmailTokens;

  for (const tone of TONES) {
    const colors = (theme.tones?.[tone] ?? base.tones?.[tone]) as ToneColors;
    tokens[`${tone}-subtle`] = colors.subtle;
    tokens[`${tone}-soft`] = colors.soft;
    tokens[`${tone}-fill`] = colors.fill;
    tokens[`${tone}-fill-fg`] = colors.fillForeground;
    tokens[`${tone}-text`] = colors.text;
  }
  cache.set(theme, tokens);
  return tokens;
}

export interface Paint {
  bg?: TokenName;
  fg?: TokenName;
  /** Colour of the border whose width and sides `style` sets. */
  bd?: TokenName;
}

/**
 * Colours for an element: inline for every client, and as classes the dark
 * palette can reach. Spread the result onto the element.
 */
export function paint(
  theme: EmailTheme,
  { bg, fg, bd }: Paint,
  style: React.CSSProperties = {},
  className?: string,
): { className?: string; style: React.CSSProperties } {
  const tokens = resolveTokens(theme);
  const classes = [
    className,
    ...(theme.dark
      ? [bg && `lm-bg-${bg}`, fg && `lm-fg-${fg}`, bd && `lm-bd-${bd}`]
      : []),
  ].filter(Boolean);
  return {
    className: classes.length ? classes.join(" ") : undefined,
    style: {
      ...style,
      ...(bg ? { backgroundColor: tokens[bg] } : {}),
      ...(fg ? { color: tokens[fg] } : {}),
      ...(bd ? { borderColor: tokens[bd] } : {}),
    },
  };
}

/**
 * The rules that repaint {@link paint}'s classes on a dark page. `page` selects
 * what else carries the canvas colour but cannot be given a class.
 */
export function darkStylesheet(theme: EmailTheme, page?: string): string {
  if (!theme.dark) return "";
  const light = resolveTokens(theme);
  const dark = resolveTokens(theme.dark);
  const rules = (Object.keys(dark) as TokenName[])
    .filter((name) => dark[name] !== light[name])
    .map(
      (name) =>
        `.lm-bg-${name}{background-color:${dark[name]} !important}` +
        `.lm-fg-${name}{color:${dark[name]} !important}` +
        `.lm-bd-${name}{border-color:${dark[name]} !important}`,
    );
  if (page) rules.push(`${page}{background-color:${dark.canvas} !important}`);
  return `@media (prefers-color-scheme:dark){${rules.join("")}}`;
}

const RADIUS_STEPS = { sm: 6, md: 7, lg: 8, xl: 9 } as const;

/** A step of the UI's radius scale, which grows from `--radius` in sevenths. */
export function radius(
  theme: EmailTheme,
  step: keyof typeof RADIUS_STEPS,
): string {
  const base = Number.parseFloat(theme.radius);
  return `${Math.round(((Number.isFinite(base) ? base : 14) * RADIUS_STEPS[step]) / 7)}px`;
}

/**
 * A frame around a card is a third rounder than the card, as in the UI's
 * `Card`, so the two curves stay concentric.
 */
export function frameRadius(cardRadius: string): string {
  const px = Number.parseFloat(cardRadius);
  return Number.isFinite(px) ? `${Math.round((px * 4) / 3)}px` : cardRadius;
}

const MONO =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace";

export function monoFont(theme: EmailTheme): string {
  return theme.fontMono ?? MONO;
}
