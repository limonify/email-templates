import * as React from "react";
import { paint, type Paint } from "../theme/tokens.js";
import type { ColorTone, EmailTheme } from "../theme/types.js";

export type BadgeVariant = "neutral" | "primary" | "outline" | ColorTone;

export interface EmailBadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: "sm" | "md";
  fontSize?: string;
  padding?: string;
  dot?: boolean;
  margin?: string;
  theme: EmailTheme;
}

function badgePaint(variant: BadgeVariant): Paint {
  switch (variant) {
    case "neutral":
      return { bg: "muted", fg: "intense", bd: "muted" };
    case "primary":
      return { bg: "primary", fg: "primary-fg", bd: "primary" };
    case "outline":
      return { bg: "card", fg: "intense", bd: "border" };
    default:
      return {
        bg: `${variant}-fill`,
        fg: `${variant}-fill-fg`,
        bd: `${variant}-fill`,
      };
  }
}

/** A status pill. Made of a `span`, so it can also sit inside a line of text. */
export const EmailBadge: React.FC<EmailBadgeProps> = ({
  children,
  variant = "neutral",
  size = "md",
  fontSize,
  padding,
  dot = false,
  margin = "0 0 16px",
  theme,
}) => {
  const small = size === "sm";
  return (
    <span
      {...paint(theme, badgePaint(variant), {
        display: "inline-block",
        margin,
        padding:
          padding || (small ? "1px 7px" : theme.badgePadding || "3px 9px"),
        borderRadius: "999px",
        borderWidth: "1px",
        borderStyle: "solid",
        fontSize: fontSize || (small ? "11px" : theme.badgeFontSize || "12px"),
        lineHeight: "16px",
        fontWeight: 500,
        whiteSpace: "nowrap",
        verticalAlign: "middle",
        fontFamily: theme.fontFamily,
      })}
    >
      {dot ? <span style={{ fontSize: "8px" }}>●&nbsp;&nbsp;</span> : null}
      {children}
    </span>
  );
};
