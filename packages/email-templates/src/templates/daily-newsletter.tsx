import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { InfoCard } from "../components/info-card.js";
import { EntryList } from "../components/entry-list.js";
import { EmailHeading, EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface NewsItem {
  title: string;
  snippet: string;
  url: string;
  tag?: string;
  readTime?: string;
}

export interface DailyNewsletterEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  issueNumber?: string;
  date?: string;
  heading?: string;
  description?: string;
  topStory?: NewsItem;
  topStoryLabel?: string;
  readMoreText?: string;
  curatedLabel?: string;
  curatedItems?: NewsItem[];
  footerNote?: string;
}

export const DailyNewsletterEmail: React.FC<DailyNewsletterEmailProps> = ({
  appName = "Limonify Daily",
  badgeText,
  issueNumber = "#142",
  date = "Monday, August 31, 2026",
  heading = "Daily Tech & Architecture Briefing",
  description = "Your morning curated digest of software architecture, engineering breakthroughs, and open-source releases.",
  topStoryLabel = "Top Story",
  readMoreText = "Read article",
  curatedLabel = "Curated Highlights",
  topStory,
  curatedItems,
  footerNote,
  theme,
  ...layoutProps
}) => {
  const defaultTopStory: NewsItem = {
    title: "Designing High-Throughput Distributed Microfrontends with React 19",
    snippet:
      "A deep dive into zero-runtime layout shift, native CSS variable inheritance, and edge rendering strategies for developer tools.",
    url: "https://ui.limonify.com/blog/distributed-microfrontends",
    tag: "Architecture",
    readTime: "4 min read",
  };

  const defaultCuratedItems: NewsItem[] = [
    {
      title: "TypeScript 7.0 and ECMAScript 2026 Feature Deep-Dive",
      snippet:
        "New compiler optimizers reduce incremental type-check latency by 45%.",
      url: "https://ui.limonify.com/blog/typescript-7-features",
      tag: "TypeScript",
      readTime: "3 min",
    },
    {
      title: "Mathematical OKLCH Color Space in Modern UI Systems",
      snippet:
        "Why perception-uniform color algorithms eliminate contrast degradation across dark modes.",
      url: "https://ui.limonify.com/blog/oklch-design-systems",
      tag: "Design Systems",
      readTime: "5 min",
    },
  ];

  const resolvedTopStory = topStory || defaultTopStory;
  const resolvedCurated = curatedItems || defaultCuratedItems;
  const resolvedFooter =
    footerNote ||
    "You are receiving this daily briefing because you are subscribed to Limonify Daily.";

  return (
    <EmailLayout
      previewText={resolvedTopStory.title}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailText size="sm" margin="0 0 8px" theme={theme}>
        {[badgeText, issueNumber, date].filter(Boolean).join(" · ")}
      </EmailText>
      <EmailIntro heading={heading} theme={theme}>
        {description}
      </EmailIntro>
      <InfoCard theme={theme}>
        <EmailText size="sm" theme={theme}>
          {[topStoryLabel, resolvedTopStory.readTime]
            .filter(Boolean)
            .join(" · ")}
        </EmailText>
        <EmailHeading level="section" margin="4px 0" theme={theme}>
          {resolvedTopStory.title}
        </EmailHeading>
        <EmailText size="sm" tone="body" theme={theme}>
          {resolvedTopStory.snippet}
        </EmailText>
        <EmailButton
          href={resolvedTopStory.url}
          variant="outline"
          size="sm"
          margin="14px 0 2px"
          theme={theme}
        >
          {readMoreText}
        </EmailButton>
      </InfoCard>
      <EmailHeading level="section" margin="28px 0 0" theme={theme}>
        {curatedLabel}
      </EmailHeading>
      <EntryList
        entries={resolvedCurated.map((item) => ({
          title: item.title,
          description: item.snippet,

          meta: [item.tag, item.readTime].filter(Boolean).join(" · "),
          url: item.url,
          linkLabel: readMoreText,
        }))}
        margin="0"
        theme={theme}
      />
      <EmailText size="xs" margin="12px 0 0" theme={theme}>
        {resolvedFooter}
      </EmailText>
    </EmailLayout>
  );
};
