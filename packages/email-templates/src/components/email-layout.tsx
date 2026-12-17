import * as React from "react";
import {
  Body,
  Container,
  Head,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { BrandLogo } from "./brand-logo.js";
import { EmailBadge, type BadgeVariant } from "./badge.js";
import { EmailHeading, EmailText } from "./typography.js";
import {
  darkStylesheet,
  frameRadius,
  isDarkTheme,
  paint,
  radius,
} from "../theme/tokens.js";
import type { EmailTheme, SocialLink } from "../theme/types.js";

export interface EmailLayoutProps {
  /** Language of the message, for screen readers and translation prompts. */
  lang?: string;
  previewText?: string;
  appName?: string;
  logoUrl?: string;
  logoWidth?: number | string;
  logoHeight?: number | string;
  logoRadius?: number | string;
  brandNameSize?: string;
  brandNameWeight?: string | number;
  showBrandName?: boolean;
  containerWidth?: string;
  cardPadding?: string;
  cardRadius?: string;
  headingSize?: string;
  headingWeight?: string | number;
  headingLetterSpacing?: string;
  bodySize?: string;
  bodyLineHeight?: string;
  badgeText?: string;
  supportUrl?: string;
  supportText?: string;
  supportLinkText?: string;
  unsubscribeUrl?: string;
  unsubscribeText?: string;
  companyAddress?: string;
  copyrightText?: string;
  socialLinks?: SocialLink[];
  align?: "left" | "center";
  cardStyle?: "double-frame" | "single" | "minimal";
  children: React.ReactNode;
  theme: EmailTheme;
}

/**
 * Long unbreakable strings - a file path in a stack trace, an API key, a
 * tracking number, a signed URL - set the min-content width of the table they
 * sit in, which forces the whole message wider than the screen. `anywhere` is
 * what shrinks min-content; `break-word` only wraps once the box is already
 * too small, so it does not stop the overflow. Both properties inherit, so
 * declaring them on the card covers everything inside it.
 */
const WRAP_STYLE = {
  overflowWrap: "anywhere",
  wordBreak: "break-word",
} as const;

/** React Email paints and pads the page on a cell inside the body, not on it. */
const PAGE = ".lm-body>table>tbody>tr>td";

const RESPONSIVE_CSS = `
.lm-wrap{overflow-wrap:anywhere;word-break:break-word}
@media only screen and (max-width:480px){
${PAGE}{padding:20px 0 !important}
.lm-container{padding:0 10px !important}
.lm-frame{padding:6px !important}
.lm-card{padding:24px 20px !important}
.lm-btn{display:block !important;padding-top:13px !important;padding-bottom:13px !important}
.lm-code{font-size:28px !important;letter-spacing:6px !important}
.lm-otp-slot{width:40px !important;height:44px !important}
}`.replace(/\n/g, "");

const SOCIAL_LABELS: Record<SocialLink["platform"], string> = {
  github: "GitHub",
  twitter: "X",
  discord: "Discord",
  linkedin: "LinkedIn",
  website: "Website",
};

/** Links of the footer, a dot between each two. */
function FooterLinks({
  links,
  theme,
}: {
  links: ReadonlyArray<{ label: string; url: string }>;
  theme: EmailTheme;
}) {
  return (
    <>
      {links.map(({ label, url }, index) => (
        <React.Fragment key={url}>
          {index ? " · " : null}
          <Link
            href={url}
            {...paint(
              theme,
              { fg: "muted-fg" },
              { textDecoration: "underline" },
            )}
          >
            {label}
          </Link>
        </React.Fragment>
      ))}
    </>
  );
}

export const EmailLayout: React.FC<EmailLayoutProps> = ({
  lang = "en",
  previewText,
  appName = "Limonify",
  logoUrl,
  logoWidth,
  logoHeight,
  logoRadius,
  brandNameSize,
  brandNameWeight,
  showBrandName = true,
  containerWidth,
  cardPadding,
  cardRadius,
  supportUrl,
  supportText = "Need help or have questions?",
  supportLinkText = "Contact support",
  unsubscribeUrl,
  unsubscribeText = "Unsubscribe",
  companyAddress,
  copyrightText,
  socialLinks = [],
  cardStyle = "double-frame",
  children,
  theme,
}) => {
  const style = theme.cardStyle || cardStyle;
  const innerRadius = cardRadius || radius(theme, "xl");
  const padding = cardPadding || theme.cardPadding || "32px";
  // Tells the client which palettes the message has, so that it does not
  // invert colours of its own accord.
  const scheme = theme.dark
    ? "light dark"
    : isDarkTheme(theme)
      ? "dark"
      : "light";
  const footerLinks = [
    ...socialLinks.map(({ platform, url }) => ({
      label: SOCIAL_LABELS[platform] ?? platform,
      url,
    })),
    ...(unsubscribeUrl
      ? [{ label: unsubscribeText, url: unsubscribeUrl }]
      : []),
  ];

  const card = (
    <div
      {...paint(
        theme,
        // Inside a frame the card needs only a faint edge.
        {
          bg: "card",
          bd: style === "double-frame" ? "border-muted" : "border",
        },
        {
          borderWidth: "1px",
          borderStyle: "solid",
          borderRadius: innerRadius,
          padding,
          ...WRAP_STYLE,
        },
        "lm-card lm-wrap",
      )}
    >
      {children}
    </div>
  );

  return (
    <Html lang={lang}>
      <Head>
        {/* Without this, Gmail on Android and several webmail clients lay the
            message out at desktop width and then zoom out, shrinking the text. */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content={scheme} />
        <meta name="supported-color-schemes" content={scheme} />
        <style
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: RESPONSIVE_CSS }}
        />
        {/* On its own: a client that cannot read it drops only this sheet. */}
        {theme.dark ? (
          <style
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{
              __html: `:root{color-scheme:light dark}${darkStylesheet(theme, PAGE)}`,
            }}
          />
        ) : null}
      </Head>
      {previewText ? <Preview>{previewText}</Preview> : null}
      <Body
        {...paint(
          theme,
          { bg: "canvas" },
          {
            fontFamily: theme.fontFamily,
            margin: 0,
            padding: "40px 0",
            WebkitFontSmoothing: "antialiased",
          },
          "lm-body",
        )}
      >
        <Container
          className="lm-container"
          style={{
            maxWidth: containerWidth || theme.containerWidth || "560px",
            margin: "0 auto",
            padding: "0 16px",
          }}
        >
          <Section style={{ padding: "0 8px 20px" }}>
            <BrandLogo
              appName={appName}
              logoUrl={logoUrl}
              logoWidth={logoWidth}
              logoHeight={logoHeight}
              logoRadius={logoRadius}
              brandNameSize={brandNameSize}
              brandNameWeight={brandNameWeight}
              showBrandName={showBrandName}
              theme={theme}
            />
          </Section>

          {style === "double-frame" ? (
            <div
              {...paint(
                theme,
                { bg: "frame", bd: "border-muted" },
                {
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderRadius: frameRadius(innerRadius),
                  padding: "8px",
                },
                "lm-frame",
              )}
            >
              {card}
            </div>
          ) : style === "single" ? (
            card
          ) : (
            <div
              className="lm-wrap"
              style={{ padding: "8px 8px 0", ...WRAP_STYLE }}
            >
              {children}
            </div>
          )}

          <Section
            className="lm-wrap"
            style={{ padding: "24px 8px 0", ...WRAP_STYLE }}
          >
            {supportUrl ? (
              <EmailText size="sm" margin="0 0 12px" theme={theme}>
                {supportText}{" "}
                <Link
                  href={supportUrl}
                  {...paint(
                    theme,
                    { fg: "intense" },
                    { textDecoration: "underline" },
                  )}
                >
                  {supportLinkText}
                </Link>
              </EmailText>
            ) : null}
            {footerLinks.length ? (
              <EmailText size="xs" margin="0 0 4px" theme={theme}>
                <FooterLinks links={footerLinks} theme={theme} />
              </EmailText>
            ) : null}
            {companyAddress ? (
              <EmailText size="xs" margin="0 0 4px" theme={theme}>
                {companyAddress}
              </EmailText>
            ) : null}
            <EmailText size="xs" theme={theme}>
              {copyrightText || `© ${new Date().getFullYear()} ${appName}`}
            </EmailText>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export interface EmailIntroProps {
  /** A status worth a pill: paid, failed, shipped. Most emails have none. */
  badgeText?: string;
  badgeVariant?: BadgeVariant;
  heading?: string;
  children?: React.ReactNode;
  headingSize?: string;
  headingWeight?: string | number;
  headingLetterSpacing?: string;
  bodySize?: string;
  bodyLineHeight?: string;
  align?: "left" | "center";
  theme: EmailTheme;
}

/** How every email begins: what it is, and what it wants. */
export const EmailIntro: React.FC<EmailIntroProps> = ({
  badgeText,
  badgeVariant = "neutral",
  heading,
  children,
  headingSize,
  headingWeight,
  headingLetterSpacing,
  bodySize,
  bodyLineHeight,
  align,
  theme,
}) => (
  <>
    {badgeText ? (
      <div style={{ textAlign: align }}>
        <EmailBadge variant={badgeVariant} theme={theme}>
          {badgeText}
        </EmailBadge>
      </div>
    ) : null}
    {heading ? (
      <EmailHeading
        size={headingSize}
        weight={headingWeight}
        letterSpacing={headingLetterSpacing}
        align={align}
        theme={theme}
      >
        {heading}
      </EmailHeading>
    ) : null}
    {children ? (
      <EmailText
        size={bodySize}
        lineHeight={bodyLineHeight}
        tone="body"
        align={align}
        margin="0 0 16px"
        theme={theme}
      >
        {children}
      </EmailText>
    ) : null}
  </>
);
