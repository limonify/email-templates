import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { InfoCard } from "../components/info-card.js";
import {
  DeviceSessionCard,
  type DeviceSessionLabels,
  type DeviceSessionProps,
} from "../components/device-session-card.js";
import type { EmailTheme } from "../theme/types.js";

export interface TwoFactorDisabledEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  sessionLabels?: DeviceSessionLabels;
  heading?: string;
  description?: string;
  secureAccountUrl?: string;
  actionText?: string;
  securityWarning?: string;
  sessionDetails?: Omit<DeviceSessionProps, "theme">;
}

export const TwoFactorDisabledEmail: React.FC<TwoFactorDisabledEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "Two-factor authentication disabled",
  description,
  secureAccountUrl = "{{ .SecureAccountURL }}",
  actionText = "Secure account & re-enable 2FA",
  securityWarning,
  sessionDetails,
  sessionLabels,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `Two-Factor Authentication (2FA) was recently disabled on your ${appName} account. If you did not make this change, your credentials may be compromised.`;
  const resolvedWarning =
    securityWarning ||
    "Disabling two-factor authentication leaves your workspace vulnerable to unauthorized access. We strongly recommend keeping 2FA enabled.";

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
      {sessionDetails ? (
        <DeviceSessionCard
          labels={sessionLabels}
          {...sessionDetails}
          theme={theme}
        />
      ) : null}
      <InfoCard tone="error" theme={theme}>
        {resolvedWarning}
      </InfoCard>
      <EmailButton href={secureAccountUrl} theme={theme}>
        {actionText}
      </EmailButton>
    </EmailLayout>
  );
};
