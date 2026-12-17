/** The status families of `@limonify/ui`, plus its secondary colour. */
export type ColorTone = "secondary" | "success" | "warning" | "error" | "info";

export interface ToneColors {
  /** Backdrop of a tinted box. `--{tone}-subtle` */
  subtle: string;
  /** Border of a tinted box. `--{tone}-soft` */
  soft: string;
  /** Fill of a badge. `--{tone}-muted` */
  fill: string;
  /** Text on {@link fill}. `--{tone}-foreground` */
  fillForeground: string;
  /** Coloured text and meters. `--{tone}-intense` */
  text: string;
}

/**
 * The palette of an email. Only the first group is required; what is left out
 * of the second is mixed from the first (see `resolveTokens`), so a theme of a
 * few colours still looks of a piece.
 */
export interface EmailTheme {
  name?: string;
  primary: string;
  primaryForeground: string;
  background: string;
  surface: string;
  surfaceBorder: string;
  foreground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  radius: string;
  fontFamily: string;
  cardStyle?: "double-frame" | "single" | "minimal";

  /** The page behind the card. `--canvas`, or the background without one. */
  canvas?: string;
  /** The frame around the card. `--background-soft` */
  frame?: string;
  /** Boxes inside the card. `--background-subtle` */
  surfaceSubtle?: string;
  /** Meter tracks and placeholders. `--background-strong` */
  surfaceStrong?: string;
  /** Hairlines between rows. `--border-muted` */
  borderMuted?: string;
  /** Body copy. `--foreground` */
  bodyForeground?: string;
  primarySubtle?: string;
  primarySoft?: string;
  tones?: Partial<Record<ColorTone, ToneColors>>;
  fontMono?: string;

  /**
   * The same email on a dark page. Set, it ships along with this palette and
   * takes over in clients that follow the reader's colour scheme.
   */
  dark?: EmailTheme;

  // Sizing & Typography Overrides
  containerWidth?: string;
  cardPadding?: string;
  headingSize?: string;
  headingWeight?: string | number;
  headingLetterSpacing?: string;
  bodySize?: string;
  bodyLineHeight?: string;
  buttonFontSize?: string;
  buttonPadding?: string;
  buttonRadius?: string;
  badgeFontSize?: string;
  badgePadding?: string;
}

export type TemplateEngine = "go" | "handlebars" | "raw" | "custom";

/** `auto` ships both palettes and follows the reader's colour scheme. */
export type EmailColorMode = "light" | "dark" | "auto";

export interface SocialLink {
  platform: "github" | "twitter" | "discord" | "linkedin" | "website";
  url: string;
}

export interface BrandingConfig {
  appName?: string;
  logoUrl?: string;
  logoWidth?: number;
  logoHeight?: number;
  logoRadius?: number | string;
  brandNameSize?: string;
  brandNameWeight?: string | number;
  showBrandName?: boolean;
  supportUrl?: string;
  supportText?: string;
  supportLinkText?: string;
  unsubscribeUrl?: string;
  unsubscribeText?: string;
  companyAddress?: string;
  copyrightText?: string;
  socialLinks?: SocialLink[];
}

export interface LimonifyEmailConfig {
  theme?: Partial<EmailTheme>;
  themeCssPath?: string;
  mode?: EmailColorMode;
  engine?: TemplateEngine;
  locales?: string[];
  localesDir?: string;
  translations?: Record<
    string,
    import("../i18n/types.js").DeepPartial<
      import("../i18n/types.js").EmailLocaleDictionary
    >
  >;
  outputDir?: string;
  branding?: BrandingConfig;
  templates?: Record<string, Record<string, any>>;
}
