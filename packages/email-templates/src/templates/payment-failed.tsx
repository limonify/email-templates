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

export interface PaymentFailedEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  amount?: string;
  amountLabel?: string;
  planName?: string;
  retryDate?: string;
  retryDateLabel?: string;
  updateBillingUrl?: string;
  buttonText?: string;
  noticeText?: string;
}

export const PaymentFailedEmail: React.FC<PaymentFailedEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText = "Payment failed",
  heading = "Payment unsuccessful",
  description,
  amount = "{{ .Amount }}",
  amountLabel = "Amount due",
  planName = "{{ .PlanName }}",
  retryDate = "{{ .RetryDate }}",
  retryDateLabel = "Next retry attempt",
  updateBillingUrl = "{{ .UpdateBillingURL }}",
  buttonText = "Update payment method",
  noticeText,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `We were unable to process your payment of ${amount} for ${planName}. Please update your payment details to maintain uninterrupted access.`;
  const resolvedNotice =
    noticeText ||
    "If your payment details are not updated, your workspace access may be temporarily suspended.";

  return (
    <EmailLayout
      previewText={resolvedDescription}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro
        badgeText={badgeText}
        badgeVariant="error"
        heading={heading}
        theme={theme}
      >
        {resolvedDescription}
      </EmailIntro>
      <DetailList
        rows={[
          { label: amountLabel, value: amount, strong: true },
          { label: retryDateLabel, value: retryDate },
        ]}
        theme={theme}
      />
      <EmailButton href={updateBillingUrl} theme={theme}>
        {buttonText}
      </EmailButton>
      <EmailText size="sm" margin="20px 0 0" theme={theme}>
        {resolvedNotice}
      </EmailText>
    </EmailLayout>
  );
};
