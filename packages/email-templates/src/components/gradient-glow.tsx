import * as React from "react";
import { resolveTokens } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";

export interface GradientGlowProps {
  theme: EmailTheme;
}

/** A thin line of the accent colour that fades out towards both ends. */
export const GradientGlow: React.FC<GradientGlowProps> = ({ theme }) => (
  <div
    style={{
      height: "2px",
      width: "100%",
      background: `linear-gradient(90deg, transparent 0%, ${resolveTokens(theme).accent} 50%, transparent 100%)`,
      margin: "0 auto 28px",
    }}
  />
);
