import * as React from "react";
import { monoFont, paint, radius } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";

export interface CodeBoxProps {
  code: string;
  /** `value` is one thing to copy, `log` lines of output. */
  variant?: "value" | "log";
  tone?: "neutral" | "error";
  margin?: string;
  theme: EmailTheme;
}

export const CodeBox: React.FC<CodeBoxProps> = ({
  code,
  variant = "value",
  tone = "neutral",
  margin = "20px 0",
  theme,
}) => {
  const log = variant === "log";
  return (
    <div
      {...paint(
        theme,
        tone === "error"
          ? { bg: "error-subtle", fg: "error-text", bd: "error-soft" }
          : { bg: "surface", fg: "intense", bd: "border" },
        {
          borderWidth: "1px",
          borderStyle: "solid",
          borderRadius: radius(theme, log ? "sm" : "lg"),
          padding: log ? "12px 14px" : "16px 18px",
          margin,
          textAlign: log ? "left" : "center",
          fontFamily: monoFont(theme),
          fontSize: log ? "12px" : "18px",
          lineHeight: log ? "18px" : "28px",
          fontWeight: log ? 400 : 600,
          letterSpacing: log ? undefined : "1px",
          // `pretty` output would indent lines kept by `pre-wrap`, so a log's
          // line breaks are elements instead.
        },
      )}
    >
      {log
        ? code.split("\n").map((line, index) => (
            <React.Fragment key={index}>
              {index ? <br /> : null}
              {line.replace(/^ +/, (indent) => " ".repeat(indent.length))}
            </React.Fragment>
          ))
        : code}
    </div>
  );
};
