import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface MagicLinkEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  loginUrl?: string;
  buttonText?: string;
  expiresIn?: string;
  securityNoticeText?: string;
}

export const MagicLinkEmail: React.FC<MagicLinkEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading,
  description,
  loginUrl = "{{ .LoginURL }}",
  buttonText = "Sign in to account",
  expiresIn = "{{ .ExpiresIn }}",
  securityNoticeText,
  theme,
  ...layoutProps
}) => {
  const resolvedHeading = heading || `Sign in to ${appName}`;
  const resolvedDescription =
    description ||
    `Click the button below to securely sign in to your ${appName} account:`;
  const resolvedNotice =
    securityNoticeText ||
    `This single-use link will expire in ${expiresIn}. If you did not request this email, you can safely ignore it.`;

  return (
    <EmailLayout
      previewText={resolvedDescription}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro badgeText={badgeText} heading={resolvedHeading} theme={theme}>
        {resolvedDescription}
      </EmailIntro>
      <EmailButton href={loginUrl} theme={theme}>
        {buttonText}
      </EmailButton>
      <EmailText size="sm" margin="20px 0 0" theme={theme}>
        {resolvedNotice}
      </EmailText>
    </EmailLayout>
  );
};
