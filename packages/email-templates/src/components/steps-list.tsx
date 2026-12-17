import * as React from "react";
import { paint } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";
import { EmailText } from "./typography.js";

export interface StepItem {
  number: number | string;
  title: string;
  description: string;
  completed?: boolean;
}

export interface StepsListProps {
  steps: StepItem[];
  theme: EmailTheme;
}

/** A checklist, its marks as in the UI's `Steps`. */
export const StepsList: React.FC<StepsListProps> = ({ steps, theme }) => (
  <table
    role="presentation"
    width="100%"
    cellPadding={0}
    cellSpacing={0}
    style={{ width: "100%", borderCollapse: "collapse", margin: "20px 0 8px" }}
  >
    <tbody>
      {steps.map((step, index) => (
        <tr key={index}>
          <td
            width="28"
            style={{
              width: "28px",
              verticalAlign: "top",
              padding: "0 14px 16px 0",
            }}
          >
            <div
              {...paint(
                theme,
                step.completed
                  ? { bg: "primary", fg: "primary-fg", bd: "primary" }
                  : { bg: "card", fg: "muted-fg", bd: "border" },
                {
                  width: "26px",
                  height: "26px",
                  lineHeight: "26px",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderRadius: "50%",
                  textAlign: "center",
                  fontSize: "12px",
                  fontWeight: 600,
                  fontFamily: theme.fontFamily,
                },
              )}
            >
              {step.completed ? "✓" : step.number}
            </div>
          </td>
          <td style={{ verticalAlign: "top", padding: "3px 0 16px" }}>
            <EmailText size="sm" tone="strong" weight="600" theme={theme}>
              {step.title}
            </EmailText>
            <EmailText size="sm" margin="2px 0 0" theme={theme}>
              {step.description}
            </EmailText>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
