import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { DetailList } from "../components/detail-list.js";
import { EmailMeter } from "../components/meter.js";
import type { EmailTheme } from "../theme/types.js";

export interface UsageLimitWarningEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  metricName?: string;
  usagePercent?: string;
  currentUsage?: string;
  usageLabel?: string;
  monthlyLimit?: string;
  limitLabel?: string;
  resetDate?: string;
  resetDateLabel?: string;
  upgradeUrl?: string;
  upgradeButtonText?: string;
}

export const UsageLimitWarningEmail: React.FC<UsageLimitWarningEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "Quota limit alert",
  metricName = "{{ .MetricName }}",
  usagePercent = "85%",
  currentUsage = "{{ .CurrentUsage }}",
  usageLabel = "Current usage",
  monthlyLimit = "{{ .MonthlyLimit }}",
  limitLabel = "Monthly quota",
  resetDate = "{{ .ResetDate }}",
  resetDateLabel = "Quota resets on",
  upgradeUrl = "{{ .UpgradeURL }}",
  upgradeButtonText = "Upgrade plan",
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `You have reached ${usagePercent} of your monthly ${metricName} quota on ${appName}.`;

  return (
    <EmailLayout
      previewText={resolvedDescription}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro badgeText={badgeText} heading={heading} theme={theme}>
        {resolvedDescription}
      </EmailIntro>
      <EmailMeter
        label={metricName}
        value={usagePercent}
        tone="warning"
        margin="20px 0"
        theme={theme}
      />
      <DetailList
        rows={[
          { label: usageLabel, value: currentUsage, strong: true },
          { label: limitLabel, value: monthlyLimit },
          { label: resetDateLabel, value: resetDate },
        ]}
        theme={theme}
      />
      <EmailButton href={upgradeUrl} theme={theme}>
        {upgradeButtonText}
      </EmailButton>
    </EmailLayout>
  );
};
