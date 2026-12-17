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

export interface ApiKeyCreatedEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  keyName?: string;
  keyNameLabel?: string;
  keyPrefix?: string;
  keyPrefixLabel?: string;
  createdAt?: string;
  createdLabel?: string;
  manageUrl?: string;
  revokeButtonText?: string;
  securityNotice?: string;
}

export const ApiKeyCreatedEmail: React.FC<ApiKeyCreatedEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "New API token created",
  description = "A new API token was generated on your account. If you did not create this token, revoke it immediately.",
  keyName = "{{ .KeyName }}",
  keyNameLabel = "Token name",
  keyPrefix = "{{ .KeyPrefix }}",
  keyPrefixLabel = "Token prefix",
  createdAt = "{{ .CreatedAt }}",
  createdLabel = "Created at",
  manageUrl = "{{ .ManageURL }}",
  revokeButtonText = "Manage API tokens",
  securityNotice,
  theme,
  ...layoutProps
}) => {
  const resolvedNotice =
    securityNotice ||
    "Never share your API keys or commit them to public repositories.";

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
      <DetailList
        rows={[
          { label: keyNameLabel, value: keyName },
          { label: keyPrefixLabel, value: keyPrefix, mono: true },
          { label: createdLabel, value: createdAt },
        ]}
        theme={theme}
      />
      <EmailButton href={manageUrl} theme={theme}>
        {revokeButtonText}
      </EmailButton>
      <EmailText size="sm" margin="20px 0 0" theme={theme}>
        {resolvedNotice}
      </EmailText>
    </EmailLayout>
  );
};
