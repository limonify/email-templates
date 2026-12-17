import { describe, expect, it } from "bun:test";
import {
  defaultLimonifyAutoTheme,
  defaultLimonifyDarkTheme,
  defaultLimonifyLightTheme,
} from "../src/theme/defaults.js";
import { parseCssColorToHex, parseCssTheme } from "../src/theme/parser.js";
import { paint, resolveTokens } from "../src/theme/tokens.js";
import type { EmailTheme } from "../src/theme/types.js";
import {
  renderTemplateToHtml,
  TEMPLATES_REGISTRY,
  type TemplateId,
} from "../src/generator/render.js";

const CSS = `
:root { --background: #ffffff; --canvas: #f4f4f5; --violet: #7c3aed;
  --primary: var(--violet); --primary-foreground: #fff;
  --primary-subtle: rgb(124 58 237 / 10%); --success-muted: #a4f4cf; }
.dark { --background: #000000; --canvas: #09090b;
  --primary-subtle: rgb(124 58 237 / 10%); }
`;

describe("parser", () => {
  it("lays a translucent colour over its backdrop", () => {
    expect(parseCssColorToHex("oklch(0 0 0 / 50%)", "#ffffff")).toBe("#808080");
    expect(parseCssColorToHex("rgb(0 0 0 / 50%)", "#ffffff")).toBe("#808080");
    expect(parseCssColorToHex("#123456")).toBe("#123456");
  });

  it("reads the design system's tokens, through references", () => {
    const theme = parseCssTheme(CSS, "light");
    expect(theme.canvas).toBe("#f4f4f5");
    expect(theme.primary).toBe("#7c3aed");
    expect(theme.primarySubtle).toBe("#f2ebfd");
    expect(theme.tones?.success?.fill).toBe("#a4f4cf");
  });

  it("reads both palettes in auto mode", () => {
    const theme = parseCssTheme(CSS, "auto");
    expect(theme.canvas).toBe("#f4f4f5");
    expect(theme.dark?.canvas).toBe("#09090b");
    expect(theme.dark?.primarySubtle).toBe("#0c0618");
  });
});

describe("tokens", () => {
  it("completes a theme of a few colours", () => {
    const theme: EmailTheme = {
      primary: "#7c3aed",
      primaryForeground: "#ffffff",
      background: "#ffffff",
      surface: "#f4f4f5",
      surfaceBorder: "#e4e4e7",
      foreground: "#18181b",
      muted: "#f4f4f5",
      mutedForeground: "#71717a",
      accent: "#7c3aed",
      accentForeground: "#ffffff",
      radius: "8px",
      fontFamily: "sans-serif",
    };
    for (const color of Object.values(resolveTokens(theme))) {
      expect(color).toMatch(/^#[0-9a-f]{6}$/);
    }
  });

  it("marks elements for the dark palette only when there is one", () => {
    expect(
      paint(defaultLimonifyLightTheme, { bg: "card" }).className,
    ).toBeUndefined();
    expect(paint(defaultLimonifyAutoTheme, { bg: "card" }).className).toBe(
      "lm-bg-card",
    );
  });
});

describe("emails", () => {
  const ids = Object.keys(TEMPLATES_REGISTRY) as TemplateId[];

  it("ships the dark palette in auto mode, and only then", async () => {
    const auto = await renderTemplateToHtml("otp", defaultLimonifyAutoTheme);
    expect(auto).toContain("prefers-color-scheme:dark");
    expect(auto).toContain('content="light dark"');
    const dark = await renderTemplateToHtml("otp", defaultLimonifyDarkTheme);
    expect(dark).not.toContain("prefers-color-scheme");
  });

  it("is in one language, footer included", async () => {
    for (const id of ids) {
      const html = await renderTemplateToHtml(
        id,
        defaultLimonifyLightTheme,
        "go",
        {
          supportUrl: "https://example.com/help",
          unsubscribeUrl: "https://example.com/stop",
        },
        {},
        "tr",
      );
      expect(html).toContain('lang="tr"');
      expect(html).not.toMatch(/Contact support|Unsubscribe|All rights/);
      expect(html).toContain("https://example.com/stop");
    }
  });

  it("fills the values it was given and leaves the others", async () => {
    const html = await renderTemplateToHtml(
      "welcome",
      defaultLimonifyLightTheme,
      "go",
      { appName: "Acme" },
    );
    expect(html).toContain("Welcome to Acme");
    expect(html).toContain("{{ .UserName }}");
  });

  it("keeps a one-time code in one piece", async () => {
    const html = await renderTemplateToHtml(
      "otp",
      defaultLimonifyLightTheme,
      "go",
      {},
      { code: "849201" },
    );
    expect(html.match(/849201/g)?.length).toBeGreaterThanOrEqual(2);
  });
});
