import * as React from "react";
import { monoFont, paint, radius } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";

export interface OTPFieldProps {
  code: string;
  /**
   * `single` keeps the code in one piece, so it can be selected, copied and
   * recognised by the phone's autofill. `slots` draws a box for each digit,
   * as the app's own field does; a copied code then carries gaps.
   */
  variant?: "single" | "slots";
  slotWidth?: string | number;
  slotHeight?: string | number;
  digitSize?: string;
  slotSpacing?: string | number;
  slotRadius?: string;
  theme: EmailTheme;
}

const toLength = (value: string | number) =>
  typeof value === "number" ? `${value}px` : value;

export const OTPField: React.FC<OTPFieldProps> = ({
  code,
  variant = "single",
  slotWidth = "48px",
  slotHeight = "48px",
  digitSize,
  slotSpacing = "4px",
  slotRadius,
  theme,
}) => {
  const digits = code.replace(/\s+/g, "");

  // A backend placeholder has no digits to put in boxes yet.
  if (variant === "slots" && /^\w{4,8}$/.test(digits)) {
    return (
      <table
        role="presentation"
        style={{
          margin: "20px 0",
          // The spacing also runs around the row; take it back on the left.
          marginLeft: `-${toLength(slotSpacing)}`,
          borderSpacing: toLength(slotSpacing),
          borderCollapse: "separate",
        }}
      >
        <tbody>
          <tr>
            {digits.split("").map((digit, index) => (
              <td
                key={index}
                align="center"
                {...paint(
                  theme,
                  { bg: "card", fg: "intense", bd: "border" },
                  {
                    width: toLength(slotWidth),
                    height: toLength(slotHeight),
                    textAlign: "center",
                    verticalAlign: "middle",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderRadius: slotRadius || radius(theme, "lg"),
                    fontSize: digitSize || "20px",
                    fontWeight: 600,
                    fontFamily: monoFont(theme),
                  },
                  // Six slots are wider than a small phone (EmailLayout).
                  "lm-otp-slot",
                )}
              >
                {digit}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    );
  }

  return (
    <div
      {...paint(
        theme,
        { bg: "surface", fg: "intense", bd: "border" },
        {
          borderWidth: "1px",
          borderStyle: "solid",
          borderRadius: slotRadius || radius(theme, "xl"),
          // The last letter's spacing would push the code off centre.
          padding: "20px 12px 20px 20px",
          margin: "20px 0",
          textAlign: "center",
          fontSize: digitSize || "32px",
          lineHeight: "40px",
          fontWeight: 600,
          letterSpacing: "8px",
          fontFamily: monoFont(theme),
        },
        "lm-code",
      )}
    >
      {code}
    </div>
  );
};
