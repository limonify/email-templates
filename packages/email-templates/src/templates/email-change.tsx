import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface EmailChangeEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  newEmail?: string;
  confirmUrl?: string;
  buttonText?: string;
  securityNotice?: string;
}

export const EmailChangeEmail: React.FC<EmailChangeEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "Confirm your new email address",
  newEmail = "{{ .NewEmail }}",
  confirmUrl = "{{ .ConfirmURL }}",
  buttonText = "Confirm email change",
  securityNotice,
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `We received a request to update the primary email address on your ${appName} account to ${newEmail}. Click below to confirm this change:`;
  const resolvedNotice =
    securityNotice ||
    "If you did not request this email change, you can safely ignore this email. Your current address will remain unchanged.";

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
      <EmailButton href={confirmUrl} theme={theme}>
        {buttonText}
      </EmailButton>
      <EmailText size="sm" margin="20px 0 0" theme={theme}>
        {resolvedNotice}
      </EmailText>
    </EmailLayout>
  );
};
