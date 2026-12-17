import * as React from "react";
import { monoFont, paint, radius, type TokenName } from "../theme/tokens.js";
import type { ColorTone, EmailTheme } from "../theme/types.js";
import { EmailText } from "./typography.js";

export interface DetailRow {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Ids, hashes and keys. */
  mono?: boolean;
  /** Sets the row apart: a total, the one date that matters. */
  strong?: boolean;
  tone?: ColorTone;
}

export interface DetailListProps {
  title?: string;
  rows: DetailRow[];
  /** Below the rows, inside the box. */
  children?: React.ReactNode;
  margin?: string;
  theme: EmailTheme;
}

/** Labels and their values in a box: a receipt, a session, a deployment. */
export const DetailList: React.FC<DetailListProps> = ({
  title,
  rows,
  children,
  margin = "20px 0",
  theme,
}) => (
  <div
    {...paint(
      theme,
      { bg: "surface", bd: "border" },
      {
        borderWidth: "1px",
        borderStyle: "solid",
        borderRadius: radius(theme, "lg"),
        padding: "6px 18px",
        margin,
      },
    )}
  >
    {title ? (
      <EmailText
        size="sm"
        tone="strong"
        weight="600"
        margin="10px 0 4px"
        theme={theme}
      >
        {title}
      </EmailText>
    ) : null}
    <table
      role="presentation"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      style={{ width: "100%", borderCollapse: "collapse" }}
    >
      <tbody>
        {rows.map((row, index) => {
          const cell: React.CSSProperties = {
            padding: "10px 0",
            borderWidth: index ? "1px 0 0" : "0",
            borderStyle: "solid",
            fontSize: "14px",
            lineHeight: "20px",
            verticalAlign: "top",
            fontFamily: theme.fontFamily,
          };
          const label: TokenName = row.strong ? "intense" : "muted-fg";
          const value: TokenName = row.tone ? `${row.tone}-text` : "intense";
          return (
            <tr key={index}>
              <td
                {...paint(
                  theme,
                  { fg: label, bd: "border" },
                  {
                    ...cell,
                    paddingRight: "16px",
                    // A long value would otherwise squeeze a short label
                    // until it breaks inside a word.
                    ...(typeof row.label === "string" && row.label.length <= 24
                      ? { whiteSpace: "nowrap" }
                      : {}),
                    fontWeight: row.strong ? 600 : 400,
                  },
                )}
              >
                {row.label}
              </td>
              <td
                align="right"
                {...paint(
                  theme,
                  { fg: value, bd: "border" },
                  {
                    ...cell,
                    textAlign: "right",
                    fontWeight: row.strong ? 600 : 500,
                    ...(row.mono
                      ? { fontFamily: monoFont(theme), fontSize: "13px" }
                      : {}),
                  },
                )}
              >
                {row.value}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
    {children}
  </div>
);
