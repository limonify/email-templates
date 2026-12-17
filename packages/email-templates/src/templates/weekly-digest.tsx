import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { StatGrid } from "../components/stat-grid.js";
import type { EmailTheme } from "../theme/types.js";

export interface MetricItem {
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
}

export interface WeeklyDigestEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  analyticsUrl?: string;
  buttonText?: string;
  metrics?: MetricItem[];
}

export const WeeklyDigestEmail: React.FC<WeeklyDigestEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "Your weekly summary",
  description = "Here is a breakdown of your workspace performance over the past 7 days:",
  analyticsUrl = "{{ .AnalyticsURL }}",
  buttonText = "Open analytics dashboard",
  metrics,
  theme,
  ...layoutProps
}) => {
  const defaultMetrics: MetricItem[] = [
    {
      label: "API Requests",
      value: "148,290",
      change: "+18.4%",
      positive: true,
    },
    { label: "Avg Latency", value: "42ms", change: "-4ms", positive: true },
    { label: "Uptime", value: "99.99%", change: "Stable", positive: true },
    { label: "Active Users", value: "1,840", change: "+12%", positive: true },
  ];

  const resolvedMetrics = metrics || defaultMetrics;

  return (
    <EmailLayout
      previewText={description}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro badgeText={badgeText} heading={heading} theme={theme}>
        {description}
      </EmailIntro>
      <StatGrid stats={resolvedMetrics} theme={theme} />
      <EmailButton href={analyticsUrl} theme={theme}>
        {buttonText}
      </EmailButton>
    </EmailLayout>
  );
};
