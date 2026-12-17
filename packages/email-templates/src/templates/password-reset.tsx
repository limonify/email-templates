import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface PasswordResetEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  userName?: string;
  resetUrl?: string;
  buttonText?: string;
  expiresIn?: string;
  securityNoticeText?: string;
}

export const PasswordResetEmail: React.FC<PasswordResetEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "Reset your password",
  userName = "{{ .UserName }}",
  description,
  resetUrl = "{{ .ResetURL }}",
  buttonText = "Reset password",
  expiresIn = "{{ .ExpiresIn }}",
  securityNoticeText,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `We received a request to reset the password for your account. Click the button below to proceed:`;
  const resolvedNotice =
    securityNoticeText ||
    `This link will expire in ${expiresIn}. If you didn't request a password reset, no action is required.`;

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
      <EmailButton href={resetUrl} theme={theme}>
        {buttonText}
      </EmailButton>
      <EmailText size="sm" margin="20px 0 0" theme={theme}>
        {resolvedNotice}
      </EmailText>
    </EmailLayout>
  );
};
