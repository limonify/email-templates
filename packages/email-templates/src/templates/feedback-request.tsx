import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface FeedbackRequestEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  userName?: string;
  surveyUrl?: string;
  buttonText?: string;
  footerText?: string;
}

export const FeedbackRequestEmail: React.FC<FeedbackRequestEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "How has your experience been?",
  userName = "{{ .UserName }}",
  surveyUrl = "{{ .SurveyURL }}",
  buttonText = "Share feedback (2 mins)",
  footerText = "Your feedback directly shapes our product roadmap. Thank you for your time.",
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `Hi ${userName}, we would love to hear your thoughts on your experience with ${appName} so far.`;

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
      <EmailButton href={surveyUrl} theme={theme}>
        {buttonText}
      </EmailButton>
      {footerText ? (
        <EmailText size="sm" margin="20px 0 0" theme={theme}>
          {footerText}
        </EmailText>
      ) : null}
    </EmailLayout>
  );
};
