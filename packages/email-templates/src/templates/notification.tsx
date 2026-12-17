import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import {
  DeviceSessionCard,
  type DeviceSessionLabels,
  type DeviceSessionProps,
} from "../components/device-session-card.js";
import { EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface NotificationEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  sessionLabels?: DeviceSessionLabels;
  heading?: string;
  greeting?: string;
  userName?: string;
  title?: string;
  message?: string;
  actionUrl?: string;
  actionText?: string;
  sessionDetails?: Omit<DeviceSessionProps, "theme">;
}

export const NotificationEmail: React.FC<NotificationEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  userName = "{{ .UserName }}",
  title = "{{ .Title }}",
  message = "{{ .Message }}",
  actionUrl = "{{ .ActionURL }}",
  actionText = "Review activity",
  sessionDetails,
  heading,
  greeting,
  sessionLabels,
  theme,
  ...layoutProps
}) => {
  const resolvedHeading = heading || title;
  const resolvedGreeting = greeting ?? `Hi ${userName},`;

  return (
    <EmailLayout
      previewText={message}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro
        badgeText={badgeText}
        badgeVariant="warning"
        heading={resolvedHeading}
        theme={theme}
      >
        {resolvedGreeting}
      </EmailIntro>
      <EmailText theme={theme}>{message}</EmailText>
      {sessionDetails ? (
        <DeviceSessionCard
          labels={sessionLabels}
          {...sessionDetails}
          theme={theme}
        />
      ) : null}
      {actionUrl ? (
        <EmailButton href={actionUrl} theme={theme}>
          {actionText}
        </EmailButton>
      ) : null}
    </EmailLayout>
  );
};
