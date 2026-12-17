import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { EntryList } from "../components/entry-list.js";
import type { EmailTheme } from "../theme/types.js";

export interface ChangelogItem {
  title: string;
  description: string;
  tag?: string;
}

export interface ProductUpdateEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  version?: string;
  heading?: string;
  description?: string;
  changelogUrl?: string;
  buttonText?: string;
  items?: ChangelogItem[];
}

export const ProductUpdateEmail: React.FC<ProductUpdateEmailProps> = ({
  appName = "{{ .AppName }}",
  version = "{{ .Version }}",
  badgeText,
  heading,
  description,
  changelogUrl = "{{ .ChangelogURL }}",
  buttonText = "Read full release notes",
  items,
  theme,
  ...layoutProps
}) => {
  const resolvedHeading = heading || `What's new in ${appName} ${version}`;
  const resolvedDescription =
    description ||
    "Here are the latest features, improvements, and updates shipped in this release:";

  const defaultItems: ChangelogItem[] = [
    {
      title: "Design System Tokens v2",
      description:
        "Synchronized cross-platform color palettes and elevated micro-interactions.",
      tag: "New",
    },
    {
      title: "Improved Performance",
      description:
        "Reduced bundle sizes by 40% with zero runtime layout shift.",
      tag: "Improved",
    },
  ];

  const resolvedItems = items || defaultItems;

  return (
    <EmailLayout
      previewText={resolvedDescription}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro badgeText={badgeText} heading={resolvedHeading} theme={theme}>
        {resolvedDescription}
      </EmailIntro>
      <EntryList entries={resolvedItems} theme={theme} />
      <EmailButton href={changelogUrl} theme={theme}>
        {buttonText}
      </EmailButton>
    </EmailLayout>
  );
};
