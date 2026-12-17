import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { InfoCard } from "../components/info-card.js";
import { EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface AnnouncementEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  subject?: string;
  heading?: string;
  description?: string;
  userName?: string;
  message?: string;
  actionUrl?: string;
  buttonText?: string;
  noticeTitle?: string;
  noticeText?: string;
}

export const AnnouncementEmail: React.FC<AnnouncementEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  subject = "{{ .Subject }}",
  userName = "{{ .UserName }}",
  message = "We are introducing significant upgrades to our infrastructure, offering 2x faster load times and enhanced enterprise security protocols.",
  actionUrl = "{{ .ActionURL }}",
  buttonText = "Learn more",
  noticeTitle,
  noticeText,
  heading,
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedHeading = heading || `Important Update: ${subject}`;
  const resolvedDescription =
    description ||
    `Hi ${userName}, we have an important announcement regarding ${appName}:`;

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
      <EmailText theme={theme}>{message}</EmailText>
      {noticeText ? (
        <InfoCard title={noticeTitle} theme={theme}>
          {noticeText}
        </InfoCard>
      ) : null}
      {actionUrl ? (
        <EmailButton href={actionUrl} theme={theme}>
          {buttonText}
        </EmailButton>
      ) : null}
    </EmailLayout>
  );
};
