import * as React from "react";
import { paint, radius } from "../theme/tokens.js";
import type { ColorTone, EmailTheme } from "../theme/types.js";
import { EmailText } from "./typography.js";

export interface InfoCardProps {
  title?: string;
  children: React.ReactNode;
  /** Tints the box, as the UI's `Alert` does. */
  tone?: "neutral" | "primary" | ColorTone;
  margin?: string;
  theme: EmailTheme;
}

export const InfoCard: React.FC<InfoCardProps> = ({
  title,
  children,
  tone = "neutral",
  margin = "20px 0",
  theme,
}) => (
  <div
    {...paint(
      theme,
      tone === "neutral"
        ? { bg: "surface", bd: "border" }
        : { bg: `${tone}-subtle`, bd: `${tone}-soft` },
      {
        borderWidth: "1px",
        borderStyle: "solid",
        borderRadius: radius(theme, "lg"),
        padding: "16px 18px",
        margin,
      },
    )}
  >
    {title ? (
      <EmailText
        size="sm"
        tone="strong"
        weight="600"
        margin="0 0 4px"
        theme={theme}
      >
        {title}
      </EmailText>
    ) : null}
    <div
      {...paint(
        theme,
        { fg: "body" },
        {
          fontSize: "14px",
          lineHeight: "22px",
          fontFamily: theme.fontFamily,
        },
      )}
    >
      {children}
    </div>
  </div>
);
