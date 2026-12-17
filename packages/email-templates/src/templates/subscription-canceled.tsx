import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { DetailList } from "../components/detail-list.js";
import { EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface SubscriptionCanceledEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  planName?: string;
  planLabel?: string;
  expiryDate?: string;
  expiryLabel?: string;
  reactivateUrl?: string;
  reactivateButtonText?: string;
  feedbackText?: string;
}

export const SubscriptionCanceledEmail: React.FC<
  SubscriptionCanceledEmailProps
> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "Subscription canceled",
  description,
  planName = "{{ .PlanName }}",
  planLabel = "Previous plan",
  expiryDate = "{{ .ExpiryDate }}",
  expiryLabel = "Access expires on",
  reactivateUrl = "{{ .ReactivateURL }}",
  reactivateButtonText = "Reactivate subscription",
  feedbackText,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `Your subscription for ${planName} has been canceled. Your features and data will remain accessible until the end of your billing cycle.`;
  const resolvedFeedback =
    feedbackText ||
    "We would love to know how we can improve. If you have a moment, please share your thoughts with us.";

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
          { label: planLabel, value: planName },
          { label: expiryLabel, value: expiryDate, strong: true },
        ]}
        theme={theme}
      />
      <EmailButton href={reactivateUrl} theme={theme}>
        {reactivateButtonText}
      </EmailButton>
      <EmailText size="sm" margin="20px 0 0" theme={theme}>
        {resolvedFeedback}
      </EmailText>
    </EmailLayout>
  );
};
