import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { InfoCard } from "../components/info-card.js";
import { DetailList } from "../components/detail-list.js";
import type { EmailTheme } from "../theme/types.js";

export interface AccountDeletionEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  scheduledDate?: string;
  scheduledDateLabel?: string;
  cancelDeletionUrl?: string;
  cancelButtonText?: string;
  warningText?: string;
}

export const AccountDeletionEmail: React.FC<AccountDeletionEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "Account deletion scheduled",
  scheduledDate = "{{ .ScheduledDate }}",
  scheduledDateLabel = "Permanent deletion date",
  cancelDeletionUrl = "{{ .CancelDeletionURL }}",
  cancelButtonText = "Cancel deletion & keep account",
  warningText,
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `We have received your request to delete your ${appName} account. Your account has been placed into a 30-day grace period.`;
  const resolvedWarning =
    warningText ||
    "After this date, all workspaces, API keys, databases, and associated assets will be wiped permanently and cannot be recovered.";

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
            label: scheduledDateLabel,
            value: scheduledDate,
            strong: true,
            tone: "error",
          },
        ]}
        theme={theme}
      />
      <InfoCard tone="error" theme={theme}>
        {resolvedWarning}
      </InfoCard>
      <EmailButton href={cancelDeletionUrl} theme={theme}>
        {cancelButtonText}
      </EmailButton>
    </EmailLayout>
  );
};
