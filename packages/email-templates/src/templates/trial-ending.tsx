import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { DetailList } from "../components/detail-list.js";
import type { EmailTheme } from "../theme/types.js";

export interface TrialEndingEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  daysLeftValue?: string;
  heading?: string;
  description?: string;
  planName?: string;
  daysLeft?: string;
  daysLeftLabel?: string;
  expiryDate?: string;
  expiryDateLabel?: string;
  upgradeUrl?: string;
  buttonText?: string;
}

export const TrialEndingEmail: React.FC<TrialEndingEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "Your trial ends soon",
  planName = "{{ .PlanName }}",
  daysLeft = "3",
  daysLeftLabel = "Time remaining",
  expiryDate = "{{ .ExpiryDate }}",
  expiryDateLabel = "Trial ends on",
  upgradeUrl = "{{ .UpgradeURL }}",
  buttonText = "Upgrade to Pro",
  description,
  daysLeftValue,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `Your free trial for ${appName} ${planName} will expire in ${daysLeft} days. Upgrade now to keep uninterrupted access to all workspace features.`;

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
      <DetailList
        rows={[
          {
            label: daysLeftLabel,
            value: daysLeftValue ?? `${daysLeft} days`,
            strong: true,
          },
          { label: expiryDateLabel, value: expiryDate },
        ]}
        theme={theme}
      />
      <EmailButton href={upgradeUrl} theme={theme}>
        {buttonText}
      </EmailButton>
    </EmailLayout>
  );
};
