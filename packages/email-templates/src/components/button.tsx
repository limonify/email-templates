import * as React from "react";
import { Button as ReactEmailButton } from "@react-email/components";
import { paint, radius, type Paint } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";

export type ButtonVariant =
  "primary" | "secondary" | "soft" | "outline" | "destructive";

export interface EmailButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  fontSize?: string;
  padding?: string;
  borderRadius?: string;
  theme: EmailTheme;
  align?: "left" | "center" | "right";
  margin?: string;
}

export const BUTTON_PAINT: Record<ButtonVariant, Paint> = {
  primary: { bg: "primary", fg: "primary-fg", bd: "primary" },
  secondary: {
    bg: "secondary-fill",
    fg: "secondary-fill-fg",
    bd: "secondary-fill",
  },
  soft: { bg: "muted", fg: "intense", bd: "muted" },
  outline: { bg: "card", fg: "intense", bd: "border" },
  destructive: { bg: "error-fill", fg: "error-fill-fg", bd: "error-fill" },
};

/** The UI's button sizes: 32, 40 and 48 pixels tall with their border. */
export function buttonSize(theme: EmailTheme, size: "sm" | "md" | "lg") {
  switch (size) {
    case "sm":
      return {
        padding: "7px 15px",
        fontSize: "12px",
        lineHeight: "16px",
        borderRadius: radius(theme, "sm"),
      };
    case "lg":
      return {
        padding: "11px 23px",
        fontSize: "16px",
        lineHeight: "24px",
        borderRadius: radius(theme, "lg"),
      };
    default:
      return {
        padding: theme.buttonPadding || "9px 19px",
        fontSize: theme.buttonFontSize || "14px",
        lineHeight: "20px",
        borderRadius: theme.buttonRadius || radius(theme, "md"),
      };
  }
}

/** A call to action. It spans the card on a phone, to be easy to hit. */
export const EmailButton: React.FC<EmailButtonProps> = ({
  href,
  children,
  variant = "primary",
  size = "md",
  fontSize,
  padding,
  borderRadius,
  theme,
  align = "left",
  margin = "24px 0 0",
}) => {
  const base = buttonSize(theme, size);
  return (
    <div style={{ textAlign: align, margin }}>
      <ReactEmailButton
        href={href}
        {...paint(
          theme,
          BUTTON_PAINT[variant],
          {
            ...base,
            ...(padding ? { padding } : {}),
            ...(fontSize ? { fontSize } : {}),
            ...(borderRadius ? { borderRadius } : {}),
            borderWidth: "1px",
            borderStyle: "solid",
            fontWeight: 500,
            textDecoration: "none",
            textAlign: "center",
            display: "inline-block",
            fontFamily: theme.fontFamily,
          },
          "lm-btn",
        )}
      >
        {children}
      </ReactEmailButton>
    </div>
  );
};
