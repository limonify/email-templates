import * as React from "react";
import { paint } from "../theme/tokens.js";
import type { ColorTone, EmailTheme } from "../theme/types.js";

export interface EmailMeterProps {
  label?: string;
  /** `85%`, or `85`. */
  value: string | number;
  tone?: "primary" | "accent" | ColorTone;
  margin?: string;
  theme: EmailTheme;
}

/** How much of a limit is used, with its figure. */
export const EmailMeter: React.FC<EmailMeterProps> = ({
  label,
  value,
  tone = "primary",
  margin = "0",
  theme,
}) => {
  const figure = String(value).includes("%") ? String(value) : `${value}%`;
  const text: React.CSSProperties = {
    padding: "0 0 8px",
    fontSize: "14px",
    lineHeight: "20px",
    fontFamily: theme.fontFamily,
  };
  return (
    <div style={{ margin }}>
      <table
        role="presentation"
        width="100%"
        cellPadding={0}
        cellSpacing={0}
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <tbody>
          <tr>
            <td {...paint(theme, { fg: "muted-fg" }, text)}>{label}</td>
            <td
              align="right"
              {...paint(
                theme,
                { fg: "intense" },
                { ...text, textAlign: "right", fontWeight: 600 },
              )}
            >
              {figure}
            </td>
          </tr>
        </tbody>
      </table>
      <div
        {...paint(
          theme,
          { bg: "strong" },
          { height: "8px", borderRadius: "999px", overflow: "hidden" },
        )}
      >
        <div
          {...paint(
            theme,
            {
              bg:
                tone === "primary" || tone === "accent" ? tone : `${tone}-text`,
            },
            {
              width: figure,
              maxWidth: "100%",
              height: "8px",
              borderRadius: "999px",
            },
          )}
        />
      </div>
    </div>
  );
};
