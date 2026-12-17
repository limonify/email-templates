import * as React from "react";
import { paint, radius } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";
import { EmailText } from "./typography.js";

export interface Stat {
  label: string;
  value: string;
  change?: string;
  /** Colours the change; left out, the change is neither good nor bad. */
  positive?: boolean;
}

export interface StatGridProps {
  stats: Stat[];
  margin?: string;
  theme: EmailTheme;
}

/** Figures two by two, in one box. */
export const StatGrid: React.FC<StatGridProps> = ({
  stats,
  margin = "20px 0",
  theme,
}) => {
  const rows: Stat[][] = [];
  for (let i = 0; i < stats.length; i += 2) rows.push(stats.slice(i, i + 2));
  return (
    <div
      {...paint(
        theme,
        { bg: "surface", bd: "border" },
        {
          borderWidth: "1px",
          borderStyle: "solid",
          borderRadius: radius(theme, "lg"),
          margin,
        },
      )}
    >
      <table
        role="presentation"
        width="100%"
        cellPadding={0}
        cellSpacing={0}
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <tbody>
          {rows.map((row, y) => (
            <tr key={y}>
              {row.map((stat, x) => (
                <td
                  key={x}
                  colSpan={row.length === 1 ? 2 : 1}
                  width={row.length === 1 ? "100%" : "50%"}
                  {...paint(
                    theme,
                    { bd: "border" },
                    {
                      padding: "16px 18px",
                      verticalAlign: "top",
                      borderStyle: "solid",
                      borderWidth: `${y ? 1 : 0}px 0 0 ${x ? 1 : 0}px`,
                    },
                  )}
                >
                  <EmailText size="sm" theme={theme}>
                    {stat.label}
                  </EmailText>
                  <EmailText
                    size="22px"
                    lineHeight="30px"
                    tone="strong"
                    weight="600"
                    margin="2px 0 0"
                    theme={theme}
                  >
                    {stat.value}
                  </EmailText>
                  {stat.change ? (
                    <div
                      {...paint(
                        theme,
                        {
                          fg:
                            stat.positive === undefined
                              ? "muted-fg"
                              : stat.positive
                                ? "success-text"
                                : "error-text",
                        },
                        {
                          fontSize: "13px",
                          lineHeight: "20px",
                          fontFamily: theme.fontFamily,
                        },
                      )}
                    >
                      {stat.change}
                    </div>
                  ) : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
