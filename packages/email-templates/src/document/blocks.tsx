import * as React from "react";
import { Hr, Img, Link } from "@react-email/components";
import { EmailBadge } from "../components/badge.js";
import {
  BUTTON_PAINT,
  buttonSize,
  EmailButton,
  type ButtonVariant,
} from "../components/button.js";
import { CodeBox } from "../components/code-box.js";
import { DeviceSessionCard } from "../components/device-session-card.js";
import { GradientGlow } from "../components/gradient-glow.js";
import { InfoCard } from "../components/info-card.js";
import { StepsList } from "../components/steps-list.js";
import { OTPField } from "../components/otp-field.js";
import { DetailList } from "../components/detail-list.js";
import { EmailMeter } from "../components/meter.js";
import { EntryList } from "../components/entry-list.js";
import { EmailHeading, EmailText } from "../components/typography.js";
import { paint, radius } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";
import type {
  BlockDefinition,
  BlockRenderContext,
  BlockType,
  EmailBlock,
} from "./types.js";

const SOCIAL_LABELS: Record<string, string> = {
  github: "GitHub",
  twitter: "X",
  linkedin: "LinkedIn",
  discord: "Discord",
  website: "Website",
};

const BUTTON_OPTIONS = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
  { value: "soft", label: "Soft" },
  { value: "outline", label: "Outline" },
  { value: "destructive", label: "Destructive" },
];

const TONE_OPTIONS = [
  { value: "secondary", label: "Secondary" },
  { value: "success", label: "Success" },
  { value: "warning", label: "Warning" },
  { value: "error", label: "Error" },
  { value: "info", label: "Info" },
];

const ALIGN_OPTIONS = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
];

/**
 * A textarea holds one string, but email copy reads as paragraphs. Blank-line
 * separated chunks become separate <Text> elements so spacing survives in
 * clients that ignore `white-space`.
 */
function paragraphs(value: string): string[] {
  return String(value ?? "")
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function toLength(value: string | number | undefined, fallback: string) {
  if (value === undefined || value === "") return fallback;
  return typeof value === "number" ? `${value}px` : value;
}

/** A title, a line of text and perhaps a link: one column, one picture. */
function CopyBlock({
  title,
  text,
  href,
  linkLabel,
  theme,
}: {
  title?: string;
  text?: string;
  href?: string;
  linkLabel?: string;
  theme: EmailTheme;
}) {
  return (
    <>
      <EmailText tone="strong" weight="600" margin="0 0 2px" theme={theme}>
        {title}
      </EmailText>
      <EmailText size="sm" theme={theme}>
        {text}
      </EmailText>
      {href && linkLabel ? (
        <EmailText size="sm" margin="8px 0 0" theme={theme}>
          <Link
            href={href}
            {...paint(
              theme,
              { fg: "intense" },
              { fontWeight: 500, textDecoration: "underline" },
            )}
          >
            {linkLabel}
          </Link>
        </EmailText>
      ) : null}
    </>
  );
}

export const BLOCK_REGISTRY: Record<BlockType, BlockDefinition> = {
  heading: {
    type: "heading",
    label: "Heading",
    group: "content",
    description: "Section title",
    defaultProps: {
      text: "Sign in verification",
      size: "22px",
      weight: "600",
      align: "left",
    },
    fields: [
      { key: "text", label: "Text", type: "text" },
      { key: "size", label: "Font size", type: "text", placeholder: "22px" },
      {
        key: "weight",
        label: "Weight",
        type: "select",
        options: [
          { value: "500", label: "Medium (500)" },
          { value: "600", label: "Semibold (600)" },
          { value: "700", label: "Bold (700)" },
          { value: "800", label: "Extrabold (800)" },
        ],
      },
      { key: "align", label: "Align", type: "select", options: ALIGN_OPTIONS },
    ],
    render: (props, { theme }) => (
      <EmailHeading
        size={toLength(props.size, theme.headingSize || "22px")}
        weight={props.weight}
        align={props.align || "left"}
        theme={theme}
      >
        {props.text}
      </EmailHeading>
    ),
  },

  text: {
    type: "text",
    label: "Paragraph",
    group: "content",
    description: "Body copy, blank line separates paragraphs",
    defaultProps: {
      text: "Use the verification code below to complete your sign in request:",
      size: "15px",
      lineHeight: "24px",
      align: "left",
      emphasis: "body",
    },
    fields: [
      {
        key: "text",
        label: "Text",
        type: "textarea",
        help: "Backend placeholders such as {{ .UserName }} are preserved.",
      },
      { key: "size", label: "Font size", type: "text", placeholder: "15px" },
      {
        key: "lineHeight",
        label: "Line height",
        type: "text",
        placeholder: "24px",
      },
      { key: "align", label: "Align", type: "select", options: ALIGN_OPTIONS },
      {
        key: "emphasis",
        label: "Color",
        type: "select",
        options: [
          { value: "body", label: "Body" },
          { value: "muted", label: "Muted" },
          { value: "strong", label: "Strong" },
        ],
      },
    ],
    render: (props, { theme }) => {
      const parts = paragraphs(props.text);
      return (
        <>
          {parts.map((part, idx) => (
            <EmailText
              key={idx}
              size={toLength(props.size, theme.bodySize || "15px")}
              lineHeight={toLength(
                props.lineHeight,
                theme.bodyLineHeight || "24px",
              )}
              tone={
                props.emphasis === "strong"
                  ? "strong"
                  : props.emphasis === "muted"
                    ? "muted"
                    : "body"
              }
              align={props.align || "left"}
              margin={idx === parts.length - 1 ? "0 0 16px" : "0 0 12px"}
              theme={theme}
            >
              {part}
            </EmailText>
          ))}
        </>
      );
    },
  },

  button: {
    type: "button",
    label: "Button",
    group: "action",
    description: "Call to action",
    defaultProps: {
      variant: "primary",
      label: "Open dashboard",
      href: "https://example.com",
      align: "left",
      size: "md",
    },
    fields: [
      { key: "label", label: "Label", type: "text" },
      { key: "href", label: "URL", type: "url" },
      {
        key: "variant",
        label: "Variant",
        type: "select",
        options: BUTTON_OPTIONS,
      },
      { key: "align", label: "Align", type: "select", options: ALIGN_OPTIONS },
      {
        key: "size",
        label: "Size",
        type: "select",
        options: [
          { value: "sm", label: "Small" },
          { value: "md", label: "Medium" },
          { value: "lg", label: "Large" },
        ],
      },
    ],
    render: (props, { theme }) => (
      <EmailButton
        href={props.href}
        margin="24px 0"
        variant={props.variant || "primary"}
        align={props.align || "left"}
        size={props.size || "md"}
        theme={theme}
      >
        {props.label}
      </EmailButton>
    ),
  },

  "button-group": {
    type: "button-group",
    label: "Button group",
    group: "action",
    description: "Primary and secondary actions side by side",
    defaultProps: {
      layout: "attached",
      align: "left",
      buttons: [
        {
          label: "Open dashboard",
          href: "https://example.com",
          variant: "primary",
        },
        {
          label: "View docs",
          href: "https://example.com/docs",
          variant: "secondary",
        },
      ],
    },
    fields: [
      {
        key: "layout",
        label: "Layout",
        type: "select",
        options: [
          { value: "attached", label: "Attached" },
          { value: "spaced", label: "Spaced" },
        ],
      },
      { key: "align", label: "Align", type: "select", options: ALIGN_OPTIONS },
      {
        key: "buttons",
        label: "Buttons",
        type: "list",
        itemLabelKey: "label",
        defaultItem: {
          label: "New action",
          href: "https://",
          variant: "secondary",
        },
        itemFields: [
          { key: "label", label: "Label", type: "text" },
          { key: "href", label: "URL", type: "url" },
          {
            key: "variant",
            label: "Variant",
            type: "select",
            options: BUTTON_OPTIONS.filter(({ value }) => value !== "outline"),
          },
        ],
      },
    ],
    render: (props, { theme }) => {
      const buttons: Array<Record<string, any>> = props.buttons || [];
      if (!buttons.length) return null;
      const attached = props.layout !== "spaced";
      const { borderRadius: corner, ...size } = buttonSize(theme, "md");
      return (
        <div style={{ textAlign: props.align || "left", margin: "24px 0" }}>
          <table
            role="presentation"
            style={{
              display: "inline-table",
              borderCollapse: "separate",
              borderSpacing: attached ? "0" : "8px",
              marginLeft: attached ? undefined : "-8px",
            }}
          >
            <tbody>
              <tr>
                {buttons.map((button, index) => {
                  // Attached buttons round only the outer corners, the way the
                  // UI's ButtonGroup squares off the inner edges.
                  const left = !attached || index === 0 ? corner : "0";
                  const right =
                    !attached || index === buttons.length - 1 ? corner : "0";
                  // "secondary" here has always meant the quieter of the two.
                  const variant: ButtonVariant =
                    button.variant === "secondary"
                      ? "outline"
                      : button.variant || "primary";
                  return (
                    <td key={index} style={{ padding: 0 }}>
                      <Link
                        href={button.href}
                        {...paint(
                          theme,
                          BUTTON_PAINT[variant] ?? BUTTON_PAINT.primary,
                          {
                            ...size,
                            display: "inline-block",
                            fontWeight: 500,
                            textAlign: "center",
                            textDecoration: "none",
                            fontFamily: theme.fontFamily,
                            borderStyle: "solid",
                            borderWidth:
                              attached && index ? "1px 1px 1px 0" : "1px",
                            borderRadius: `${left} ${right} ${right} ${left}`,
                          },
                        )}
                      >
                        {button.label}
                      </Link>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      );
    },
  },

  badge: {
    type: "badge",
    label: "Badge",
    group: "content",
    description: "Small status pill above the heading",
    defaultProps: { text: "Verification code", variant: "neutral", dot: false },
    fields: [
      { key: "text", label: "Text", type: "text" },
      {
        key: "variant",
        label: "Variant",
        type: "select",
        options: [
          { value: "neutral", label: "Neutral" },
          { value: "primary", label: "Primary" },
          { value: "outline", label: "Outline" },
          ...TONE_OPTIONS,
        ],
      },
      { key: "dot", label: "Leading dot", type: "boolean" },
    ],
    render: (props, { theme }) => (
      <EmailBadge
        variant={props.variant || "neutral"}
        dot={Boolean(props.dot)}
        theme={theme}
      >
        {props.text}
      </EmailBadge>
    ),
  },

  divider: {
    type: "divider",
    label: "Divider",
    group: "layout",
    description: "Horizontal rule",
    defaultProps: { spacing: "20px", variant: "solid" },
    fields: [
      {
        key: "spacing",
        label: "Vertical spacing",
        type: "text",
        placeholder: "20px",
      },
      {
        key: "variant",
        label: "Style",
        type: "select",
        options: [
          { value: "solid", label: "Solid rule" },
          { value: "fade", label: "Faded (design system)" },
        ],
      },
    ],
    render: (props, { theme }) => {
      const margin = `${toLength(props.spacing, "24px")} 0`;
      return props.variant === "fade" ? (
        // Mirrors the UI's Separator, which fades out towards both ends.
        <div
          style={{
            height: "1px",
            width: "100%",
            background: `linear-gradient(to right, transparent, ${theme.surfaceBorder} 26%, ${theme.surfaceBorder} 74%, transparent)`,
            margin,
          }}
        />
      ) : (
        <Hr
          {...paint(
            theme,
            { bd: "border" },
            { borderWidth: "1px 0 0", borderStyle: "solid", margin },
          )}
        />
      );
    },
  },

  spacer: {
    type: "spacer",
    label: "Spacer",
    group: "layout",
    description: "Empty vertical space",
    defaultProps: { height: "16px" },
    fields: [
      { key: "height", label: "Height", type: "text", placeholder: "16px" },
    ],
    render: (props) => (
      <div
        style={{
          height: toLength(props.height, "16px"),
          lineHeight: toLength(props.height, "16px"),
          fontSize: "1px",
        }}
      >
        &nbsp;
      </div>
    ),
  },

  image: {
    type: "image",
    label: "Image",
    group: "content",
    description: "Hero image or screenshot",
    defaultProps: {
      src: "https://raw.githubusercontent.com/limonify/email-templates/main/.github/assets/logo.png",
      alt: "",
      width: "100%",
      align: "center",
      radius: "8px",
      href: "",
    },
    fields: [
      { key: "src", label: "Image URL", type: "url" },
      { key: "alt", label: "Alt text", type: "text" },
      {
        key: "width",
        label: "Width",
        type: "text",
        placeholder: "100% or 320px",
      },
      { key: "align", label: "Align", type: "select", options: ALIGN_OPTIONS },
      { key: "radius", label: "Corner radius", type: "text" },
      { key: "href", label: "Link to (optional)", type: "url" },
    ],
    render: (props) => {
      const img = (
        <Img
          src={props.src}
          alt={props.alt || ""}
          style={{
            width: toLength(props.width, "100%"),
            maxWidth: "100%",
            borderRadius: toLength(props.radius, "14px"),
            display: "inline-block",
            border: "0",
          }}
        />
      );
      return (
        <div style={{ textAlign: props.align || "center", margin: "16px 0" }}>
          {props.href ? <Link href={props.href}>{img}</Link> : img}
        </div>
      );
    },
  },

  "image-text": {
    type: "image-text",
    label: "Image + text",
    group: "content",
    description: "Thumbnail beside a title and description",
    defaultProps: {
      src: "https://raw.githubusercontent.com/limonify/email-templates/main/.github/assets/logo.png",
      alt: "",
      imageWidth: "96px",
      side: "left",
      title: "Design tokens v2",
      text: "Synchronised palettes across web, native and email.",
      linkLabel: "Read more",
      href: "",
    },
    fields: [
      { key: "src", label: "Image URL", type: "url" },
      { key: "alt", label: "Alt text", type: "text" },
      {
        key: "imageWidth",
        label: "Image width",
        type: "text",
        placeholder: "96px",
      },
      {
        key: "side",
        label: "Image side",
        type: "select",
        options: [
          { value: "left", label: "Left" },
          { value: "right", label: "Right" },
        ],
      },
      { key: "title", label: "Title", type: "text" },
      { key: "text", label: "Text", type: "textarea" },
      { key: "linkLabel", label: "Link label", type: "text" },
      { key: "href", label: "Link URL", type: "url" },
    ],
    render: (props, { theme }) => {
      const media = (
        <td
          style={{
            width: toLength(props.imageWidth, "96px"),
            verticalAlign: "top",
            padding: props.side === "right" ? "0 0 0 14px" : "0 14px 0 0",
          }}
        >
          <Img
            src={props.src}
            alt={props.alt || ""}
            style={{
              width: toLength(props.imageWidth, "96px"),
              maxWidth: "100%",
              borderRadius: radius(theme, "md"),
              display: "block",
              border: "0",
            }}
          />
        </td>
      );
      const copy = (
        <td style={{ verticalAlign: "top" }}>
          <CopyBlock {...props} theme={theme} />
        </td>
      );

      return (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            margin: "18px 0",
          }}
        >
          <tbody>
            <tr>
              {props.side === "right" ? (
                <>
                  {copy}
                  {media}
                </>
              ) : (
                <>
                  {media}
                  {copy}
                </>
              )}
            </tr>
          </tbody>
        </table>
      );
    },
  },

  gallery: {
    type: "gallery",
    label: "Gallery",
    group: "content",
    description: "Grid of images",
    defaultProps: {
      perRow: "2",
      images: [
        {
          src: "https://raw.githubusercontent.com/limonify/email-templates/main/.github/assets/logo.png",
          alt: "",
          href: "",
        },
        {
          src: "https://raw.githubusercontent.com/limonify/email-templates/main/.github/assets/logo.png",
          alt: "",
          href: "",
        },
      ],
    },
    fields: [
      {
        key: "perRow",
        label: "Per row",
        type: "select",
        options: [
          { value: "2", label: "2 columns" },
          { value: "3", label: "3 columns" },
        ],
      },
      {
        key: "images",
        label: "Images",
        type: "list",
        itemLabelKey: "alt",
        defaultItem: { src: "https://", alt: "", href: "" },
        itemFields: [
          { key: "src", label: "Image URL", type: "url" },
          { key: "alt", label: "Alt text", type: "text" },
          { key: "href", label: "Link URL", type: "url" },
        ],
      },
    ],
    render: (props, { theme }) => {
      const images: Array<Record<string, any>> = props.images || [];
      const perRow = Number(props.perRow) === 3 ? 3 : 2;
      const rows: Array<Array<Record<string, any>>> = [];
      for (let i = 0; i < images.length; i += perRow) {
        rows.push(images.slice(i, i + perRow));
      }

      return (
        <table
          style={{
            width: "calc(100% + 16px)",
            borderCollapse: "separate",
            borderSpacing: "8px",
            margin: "14px -8px",
            fontFamily: theme.fontFamily,
          }}
        >
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((image, index) => {
                  const img = (
                    <Img
                      src={image.src}
                      alt={image.alt || ""}
                      style={{
                        width: "100%",
                        borderRadius: radius(theme, "md"),
                        display: "block",
                        border: "0",
                      }}
                    />
                  );
                  return (
                    <td
                      key={index}
                      style={{
                        width: `${Math.round(100 / perRow)}%`,
                        verticalAlign: "top",
                      }}
                    >
                      {image.href ? <Link href={image.href}>{img}</Link> : img}
                    </td>
                  );
                })}
                {/* Keep a short last row aligned with the rows above it. */}
                {row.length < perRow
                  ? Array.from({ length: perRow - row.length }).map((_, i) => (
                      <td key={`filler-${i}`} />
                    ))
                  : null}
              </tr>
            ))}
          </tbody>
        </table>
      );
    },
  },

  columns: {
    type: "columns",
    label: "Columns",
    group: "content",
    description: "Two or three columns of copy",
    defaultProps: {
      boxed: false,
      columns: [
        {
          title: "Fast",
          text: "Pre-compiled templates render in under a millisecond.",
          linkLabel: "",
          href: "",
        },
        {
          title: "Consistent",
          text: "Every block reads its colors from your design tokens.",
          linkLabel: "",
          href: "",
        },
      ],
    },
    fields: [
      { key: "boxed", label: "Boxed columns", type: "boolean" },
      {
        key: "columns",
        label: "Columns",
        type: "list",
        itemLabelKey: "title",
        defaultItem: { title: "Column", text: "", linkLabel: "", href: "" },
        itemFields: [
          { key: "title", label: "Title", type: "text" },
          { key: "text", label: "Text", type: "textarea" },
          { key: "linkLabel", label: "Link label", type: "text" },
          { key: "href", label: "Link URL", type: "url" },
        ],
      },
    ],
    render: (props, { theme }) => {
      const columns: Array<Record<string, any>> = props.columns || [];
      if (!columns.length) return null;
      const width = `${Math.round(100 / columns.length)}%`;

      return (
        <table
          style={{
            // The spacing also runs around the cells; let it hang out.
            width: props.boxed ? "calc(100% + 16px)" : "calc(100% + 24px)",
            borderCollapse: "separate",
            borderSpacing: props.boxed ? "8px" : "12px",
            margin: props.boxed ? "14px -8px" : "14px -12px",
            fontFamily: theme.fontFamily,
          }}
        >
          <tbody>
            <tr>
              {columns.map((column, index) => (
                <td
                  key={index}
                  {...paint(
                    theme,
                    props.boxed ? { bg: "surface", bd: "border" } : {},
                    {
                      width,
                      verticalAlign: "top",
                      ...(props.boxed
                        ? {
                            borderWidth: "1px",
                            borderStyle: "solid",
                            borderRadius: radius(theme, "lg"),
                            padding: "16px 18px",
                          }
                        : {}),
                    },
                  )}
                >
                  <CopyBlock {...column} theme={theme} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      );
    },
  },

  otp: {
    type: "otp",
    label: "OTP code",
    group: "data",
    description: "One-time code, easy to copy",
    defaultProps: { code: "{{ .Code }}", variant: "single" },
    fields: [
      {
        key: "code",
        label: "Code",
        type: "text",
      },
      {
        key: "variant",
        label: "Style",
        type: "select",
        options: [
          { value: "single", label: "One piece" },
          { value: "slots", label: "A slot per digit" },
        ],
        help: "One piece copies cleanly. Slots need a code of 4 to 8 characters; a placeholder is shown in one piece.",
      },
      { key: "slotWidth", label: "Slot width", type: "text" },
      { key: "slotHeight", label: "Slot height", type: "text" },
      { key: "digitSize", label: "Digit size", type: "text" },
      { key: "slotRadius", label: "Slot radius", type: "text" },
    ],
    render: (props, { theme }) => (
      <OTPField
        code={props.code ?? ""}
        variant={props.variant || "single"}
        slotWidth={props.slotWidth || undefined}
        slotHeight={props.slotHeight || undefined}
        digitSize={props.digitSize || undefined}
        slotRadius={props.slotRadius || undefined}
        theme={theme}
      />
    ),
  },

  "code-box": {
    type: "code-box",
    label: "Code box",
    group: "data",
    description: "Monospace value on an inset surface",
    defaultProps: { code: "LMN-2026-INVITE" },
    fields: [{ key: "code", label: "Value", type: "text" }],
    render: (props, { theme }) => (
      <CodeBox code={props.code ?? ""} theme={theme} />
    ),
  },

  "info-card": {
    type: "info-card",
    label: "Info card",
    group: "content",
    description: "Boxed note with an optional title",
    defaultProps: {
      tone: "neutral",
      title: "Scheduled maintenance",
      text: "Upgrades run on Sunday between 02:00 and 02:30 UTC with zero expected downtime.",
    },
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "text", label: "Text", type: "textarea" },
      {
        key: "tone",
        label: "Tone",
        type: "select",
        options: [
          { value: "neutral", label: "Neutral" },
          { value: "primary", label: "Primary" },
          ...TONE_OPTIONS,
        ],
      },
    ],
    render: (props, { theme }) => (
      <InfoCard
        title={props.title || undefined}
        tone={props.tone || "neutral"}
        theme={theme}
      >
        {props.text}
      </InfoCard>
    ),
  },

  steps: {
    type: "steps",
    label: "Steps",
    group: "data",
    description: "Numbered onboarding checklist",
    defaultProps: {
      steps: [
        {
          number: 1,
          title: "Complete your profile",
          description: "Add your name and avatar so teammates recognise you.",
        },
        {
          number: 2,
          title: "Create your first project",
          description: "Projects keep deployments and environments together.",
        },
      ],
    },
    fields: [
      {
        key: "steps",
        label: "Steps",
        type: "list",
        itemLabelKey: "title",
        defaultItem: { number: 1, title: "New step", description: "" },
        itemFields: [
          { key: "number", label: "Number", type: "text" },
          { key: "title", label: "Title", type: "text" },
          { key: "description", label: "Description", type: "textarea" },
          { key: "completed", label: "Completed", type: "boolean" },
        ],
      },
    ],
    render: (props, { theme }) => (
      <StepsList steps={props.steps || []} theme={theme} />
    ),
  },

  "device-session": {
    type: "device-session",
    label: "Device session",
    group: "data",
    description: "Device, location and IP of a sign-in",
    defaultProps: {
      device: "MacBook Pro (macOS 15.4)",
      browser: "Safari 18.3",
      location: "San Francisco, CA, United States",
      ipAddress: "192.0.2.14",
      timestamp: "Just now",
    },
    fields: [
      { key: "device", label: "Device", type: "text" },
      { key: "browser", label: "Browser", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "ipAddress", label: "IP address", type: "text" },
      { key: "timestamp", label: "Timestamp", type: "text" },
    ],
    render: (props, { theme }) => (
      <DeviceSessionCard
        device={props.device}
        browser={props.browser}
        location={props.location}
        ipAddress={props.ipAddress}
        timestamp={props.timestamp}
        theme={theme}
      />
    ),
  },

  "key-values": {
    type: "key-values",
    label: "Summary table",
    group: "data",
    description: "Label/value rows for receipts and details",
    defaultProps: {
      title: "",
      rows: [
        { label: "Plan", value: "Limonify Pro (Annual)" },
        { label: "Amount", value: "$49.00", emphasis: true },
      ],
    },
    fields: [
      { key: "title", label: "Title", type: "text" },
      {
        key: "rows",
        label: "Rows",
        type: "list",
        itemLabelKey: "label",
        defaultItem: { label: "Label", value: "Value", emphasis: false },
        itemFields: [
          { key: "label", label: "Label", type: "text" },
          { key: "value", label: "Value", type: "text" },
          { key: "emphasis", label: "Emphasised", type: "boolean" },
        ],
      },
    ],
    render: (props, { theme }) => (
      <DetailList
        title={props.title || undefined}
        rows={(props.rows || []).map((row: Record<string, any>) => ({
          label: row.label,
          value: row.value,
          strong: Boolean(row.emphasis),
        }))}
        theme={theme}
      />
    ),
  },

  progress: {
    type: "progress",
    label: "Progress meter",
    group: "data",
    description: "Quota or usage bar with a caption",
    defaultProps: {
      label: "API requests",
      value: "88%",
      caption: "88,420 of 100,000 requests this month",
      tone: "warning",
    },
    fields: [
      { key: "label", label: "Label", type: "text" },
      {
        key: "value",
        label: "Value",
        type: "text",
        placeholder: "88%",
        help: "A percentage - the bar fills to this width.",
      },
      { key: "caption", label: "Caption", type: "text" },
      {
        key: "tone",
        label: "Tone",
        type: "select",
        options: [
          { value: "accent", label: "Accent" },
          { value: "primary", label: "Primary" },
          ...TONE_OPTIONS,
        ],
      },
    ],
    render: (props, { theme }) => (
      <InfoCard theme={theme}>
        <EmailMeter
          label={props.label}
          value={props.value ?? "0%"}
          tone={props.tone || "accent"}
          margin="2px 0 4px"
          theme={theme}
        />
        {props.caption ? (
          <EmailText size="xs" margin="8px 0 0" theme={theme}>
            {props.caption}
          </EmailText>
        ) : null}
      </InfoCard>
    ),
  },

  "link-list": {
    type: "link-list",
    label: "Link list",
    group: "content",
    description: "Newsletter-style list of links",
    defaultProps: {
      title: "Highlights",
      links: [
        {
          label: "OKLCH parser ships in v2.4",
          href: "https://example.com/changelog",
          description: "Design tokens now resolve straight from your CSS.",
        },
      ],
    },
    fields: [
      { key: "title", label: "Title", type: "text" },
      {
        key: "links",
        label: "Links",
        type: "list",
        itemLabelKey: "label",
        defaultItem: { label: "New link", href: "https://", description: "" },
        itemFields: [
          { key: "label", label: "Label", type: "text" },
          { key: "href", label: "URL", type: "url" },
          { key: "description", label: "Description", type: "textarea" },
        ],
      },
    ],
    render: (props, { theme }) => (
      <>
        {props.title ? (
          <EmailHeading level="section" margin="24px 0 0" theme={theme}>
            {props.title}
          </EmailHeading>
        ) : null}
        <EntryList
          entries={(props.links || []).map((link: Record<string, any>) => ({
            title: link.label,
            url: link.href,
            description: link.description,
          }))}
          margin="0 0 8px"
          theme={theme}
        />
      </>
    ),
  },

  "bullet-list": {
    type: "bullet-list",
    label: "Bullet list",
    group: "content",
    description: "Simple marked list",
    defaultProps: {
      marker: "disc",
      items: [
        { text: "Unlimited projects and environments" },
        { text: "Priority support with a 4-hour response time" },
      ],
    },
    fields: [
      {
        key: "marker",
        label: "Marker",
        type: "select",
        options: [
          { value: "disc", label: "Dot" },
          { value: "dash", label: "Dash" },
          { value: "check", label: "Check" },
        ],
      },
      {
        key: "items",
        label: "Items",
        type: "list",
        itemLabelKey: "text",
        defaultItem: { text: "New item" },
        itemFields: [{ key: "text", label: "Text", type: "textarea" }],
      },
    ],
    render: (props, { theme }) => {
      const items: Array<Record<string, any>> = props.items || [];
      const check = props.marker === "check";
      const marker = check ? "✓" : props.marker === "dash" ? "–" : "•";
      const cell: React.CSSProperties = {
        verticalAlign: "top",
        paddingBottom: "8px",
        fontSize: theme.bodySize || "15px",
        lineHeight: theme.bodyLineHeight || "24px",
        fontFamily: theme.fontFamily,
      };
      return (
        <table
          role="presentation"
          width="100%"
          style={{
            width: "100%",
            borderCollapse: "collapse",
            margin: "12px 0 16px",
          }}
        >
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td
                  {...paint(
                    theme,
                    { fg: check ? "accent" : "muted-fg" },
                    { ...cell, width: "22px" },
                  )}
                >
                  {marker}
                </td>
                <td {...paint(theme, { fg: "body" }, cell)}>{item.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    },
  },

  quote: {
    type: "quote",
    label: "Quote",
    group: "content",
    description: "Pull quote with an accent rule",
    defaultProps: {
      text: "We replaced three hand-written email templates with one document and never looked back.",
      author: "Sarah Connor",
      role: "Engineering Lead, Acme",
    },
    fields: [
      { key: "text", label: "Quote", type: "textarea" },
      { key: "author", label: "Author", type: "text" },
      { key: "role", label: "Role", type: "text" },
    ],
    render: (props, { theme }) => (
      <div
        {...paint(
          theme,
          { bd: "border" },
          {
            borderWidth: "0 0 0 3px",
            borderStyle: "solid",
            padding: "2px 0 2px 16px",
            margin: "20px 0",
          },
        )}
      >
        <EmailText tone="strong" margin="0" theme={theme}>
          {props.text}
        </EmailText>
        {props.author ? (
          <EmailText size="sm" margin="6px 0 0" theme={theme}>
            {props.author}
            {props.role ? `, ${props.role}` : ""}
          </EmailText>
        ) : null}
      </div>
    ),
  },

  "social-links": {
    type: "social-links",
    label: "Social links",
    group: "content",
    description: "Row of platform chips",
    defaultProps: {
      align: "left",
      links: [
        { platform: "github", url: "https://github.com/limonify", label: "" },
        { platform: "twitter", url: "https://twitter.com/limonify", label: "" },
      ],
    },
    fields: [
      { key: "align", label: "Align", type: "select", options: ALIGN_OPTIONS },
      {
        key: "links",
        label: "Links",
        type: "list",
        itemLabelKey: "platform",
        defaultItem: { platform: "website", url: "https://", label: "" },
        itemFields: [
          {
            key: "platform",
            label: "Platform",
            type: "select",
            options: [
              { value: "github", label: "GitHub" },
              { value: "twitter", label: "X / Twitter" },
              { value: "linkedin", label: "LinkedIn" },
              { value: "discord", label: "Discord" },
              { value: "website", label: "Website" },
            ],
          },
          { key: "url", label: "URL", type: "url" },
          { key: "label", label: "Label override", type: "text" },
        ],
      },
    ],
    render: (props, { theme }) => {
      const links: Array<Record<string, any>> = props.links || [];
      return (
        <div style={{ textAlign: props.align || "left", margin: "20px 0" }}>
          {/* Words rather than icons: Gmail strips inline SVG, and a remote
       icon disappears entirely when images are blocked. */}
          {links.map((link, index) => (
            <Link
              key={index}
              href={link.url}
              {...paint(
                theme,
                { bg: "card", fg: "intense", bd: "border" },
                {
                  ...buttonSize(theme, "sm"),
                  display: "inline-block",
                  marginRight: "8px",
                  marginBottom: "8px",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  fontWeight: 500,
                  textDecoration: "none",
                  fontFamily: theme.fontFamily,
                },
              )}
            >
              {link.label || SOCIAL_LABELS[link.platform] || link.platform}
            </Link>
          ))}
        </div>
      );
    },
  },

  glow: {
    type: "glow",
    label: "Accent glow",
    group: "layout",
    description: "Thin accent gradient line",
    defaultProps: {},
    fields: [],
    render: (_props, { theme }) => <GradientGlow theme={theme} />,
  },

  "raw-html": {
    type: "raw-html",
    label: "Raw HTML",
    group: "layout",
    description: "Escape hatch for hand-written markup",
    defaultProps: {
      html: '<p style="margin:0;font-size:13px;">Custom markup</p>',
    },
    fields: [
      {
        key: "html",
        label: "HTML",
        type: "textarea",
        help: "Inserted verbatim - inline styles only, as email clients drop <style> rules.",
      },
    ],
    render: (props, { theme }) => (
      // Unstyled markup inherits the document's body copy rather than the
      // client default, which would be black text on a dark card.
      <div
        {...paint(
          theme,
          { fg: "body" },
          {
            fontFamily: theme.fontFamily,
            fontSize: theme.bodySize || "15px",
            lineHeight: theme.bodyLineHeight || "24px",
          },
        )}
        dangerouslySetInnerHTML={{ __html: props.html ?? "" }}
      />
    ),
  },
};

export const BLOCK_LIST: BlockDefinition[] = Object.values(BLOCK_REGISTRY);

export function getBlockDefinition(type: BlockType): BlockDefinition {
  const def = BLOCK_REGISTRY[type];
  if (!def) throw new Error(`Unknown block type: ${type}`);
  return def;
}

/** Ids only need to be unique inside one document, not globally. */
export function createBlockId(type: BlockType | string = "block"): string {
  return `${type}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createBlock(
  type: BlockType,
  overrides: Record<string, any> = {},
): EmailBlock {
  const def = getBlockDefinition(type);
  return {
    id: createBlockId(type),
    type,
    props: structuredClone({ ...def.defaultProps, ...overrides }),
  };
}

/**
 * Missing props fall back to the block's defaults, so a document written by an
 * older editor version still renders after a block gains a field.
 */
export function renderBlock(
  block: EmailBlock,
  ctx: BlockRenderContext,
): React.ReactElement | null {
  const def = BLOCK_REGISTRY[block.type];
  if (!def) return null;
  return def.render({ ...def.defaultProps, ...block.props }, ctx);
}
