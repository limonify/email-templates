import * as React from "react";
import { Link } from "@react-email/components";
import { paint } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";
import { EmailBadge } from "./badge.js";
import { EmailText } from "./typography.js";

export interface Entry {
  title: string;
  description?: string;
  /** A kind next to the title: new, improved, a topic. */
  tag?: string;
  /** A quiet note under the text: a reading time, a date. */
  meta?: string;
  url?: string;
  /** Without one, the title itself is the link. */
  linkLabel?: string;
}

export interface EntryListProps {
  entries: Entry[];
  margin?: string;
  theme: EmailTheme;
}

/** Titled entries with a rule between them: articles, release notes, links. */
export const EntryList: React.FC<EntryListProps> = ({
  entries,
  margin = "8px 0 20px",
  theme,
}) => (
  <div style={{ margin }}>
    {entries.map((entry, index) => (
      <div
        key={index}
        {...paint(
          theme,
          { bd: "border" },
          {
            borderWidth: index ? "1px 0 0" : "0",
            borderStyle: "solid",
            padding: "16px 0",
          },
        )}
      >
        <EmailText tone="strong" weight="600" margin="0" theme={theme}>
          {entry.url && !entry.linkLabel ? (
            <Link
              href={entry.url}
              {...paint(theme, { fg: "intense" }, { textDecoration: "none" })}
            >
              {entry.title}
            </Link>
          ) : (
            entry.title
          )}
          {entry.tag ? (
            <>
              {" "}
              <EmailBadge size="sm" margin="0 0 0 4px" theme={theme}>
                {entry.tag}
              </EmailBadge>
            </>
          ) : null}
        </EmailText>
        {entry.description ? (
          <EmailText size="sm" margin="4px 0 0" theme={theme}>
            {entry.description}
          </EmailText>
        ) : null}
        {entry.meta || (entry.url && entry.linkLabel) ? (
          <EmailText size="sm" margin="8px 0 0" theme={theme}>
            {entry.url && entry.linkLabel ? (
              <Link
                href={entry.url}
                {...paint(
                  theme,
                  { fg: "intense" },
                  { fontWeight: 500, textDecoration: "underline" },
                )}
              >
                {entry.linkLabel}
              </Link>
            ) : null}
            {entry.meta && entry.url && entry.linkLabel ? " · " : null}
            {entry.meta}
          </EmailText>
        ) : null}
      </div>
    ))}
  </div>
);
