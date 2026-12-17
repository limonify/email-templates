import * as React from "react";
import { Heading, Text } from "@react-email/components";
import { paint, type TokenName } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";

type Align = "left" | "center" | "right";

export interface EmailHeadingProps {
  children: React.ReactNode;
  /** `title` names the email, `section` a part of it. */
  level?: "title" | "section";
  size?: string;
  weight?: string | number;
  letterSpacing?: string;
  align?: Align;
  margin?: string;
  theme: EmailTheme;
}

export const EmailHeading: React.FC<EmailHeadingProps> = ({
  children,
  level = "title",
  size,
  weight,
  letterSpacing,
  align,
  margin,
  theme,
}) => {
  const title = level === "title";
  return (
    <Heading
      as={title ? "h1" : "h2"}
      {...paint(
        theme,
        { fg: "intense" },
        {
          fontSize: size || (title ? theme.headingSize || "22px" : "16px"),
          lineHeight: "1.3",
          fontWeight: (weight || theme.headingWeight || "600") as any,
          letterSpacing:
            letterSpacing || theme.headingLetterSpacing || "-0.02em",
          textAlign: align,
          margin: margin ?? (title ? "0 0 8px" : "28px 0 8px"),
          fontFamily: theme.fontFamily,
        },
      )}
    >
      {children}
    </Heading>
  );
};

export interface EmailTextProps {
  children: React.ReactNode;
  /** `md` is body copy, `sm` a footnote, `xs` the small print. */
  size?: "md" | "sm" | "xs" | (string & {});
  lineHeight?: string;
  tone?: "body" | "muted" | "strong";
  weight?: string | number;
  align?: Align;
  margin?: string;
  theme: EmailTheme;
}

const TEXT_TONES: Record<NonNullable<EmailTextProps["tone"]>, TokenName> = {
  body: "body",
  muted: "muted-fg",
  strong: "intense",
};

export const EmailText: React.FC<EmailTextProps> = ({
  children,
  size = "md",
  lineHeight,
  tone,
  weight,
  align,
  margin,
  theme,
}) => {
  const scale = {
    md: [theme.bodySize || "15px", theme.bodyLineHeight || "24px"],
    sm: ["14px", "20px"],
    xs: ["12px", "18px"],
  }[size as "md" | "sm" | "xs"] ?? [size, "1.6"];
  return (
    <Text
      {...paint(
        theme,
        { fg: TEXT_TONES[tone ?? (size === "md" ? "body" : "muted")] },
        {
          fontSize: scale[0],
          lineHeight: lineHeight || scale[1],
          fontWeight: weight as any,
          textAlign: align,
          margin: margin ?? (size === "md" ? "0 0 16px" : "0"),
          fontFamily: theme.fontFamily,
        },
      )}
    >
      {children}
    </Text>
  );
};
