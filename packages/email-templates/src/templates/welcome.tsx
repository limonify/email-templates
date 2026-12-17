import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { StepsList, type StepItem } from "../components/steps-list.js";
import { EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface WelcomeEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  footerText?: string;
  userName?: string;
  dashboardUrl?: string;
  buttonText?: string;
  steps?: StepItem[];
}

export const WelcomeEmail: React.FC<WelcomeEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading,
  description,
  footerText = "Let us know if you have any questions along the way.",
  userName = "{{ .UserName }}",
  dashboardUrl = "{{ .DashboardURL }}",
  buttonText = "Go to dashboard",
  steps,
  theme,
  ...layoutProps
}) => {
  const resolvedHeading = heading || `Welcome to ${appName}`;
  const resolvedDescription =
    description || `Hi ${userName}, your account is set up and ready to use.`;

  const defaultSteps: StepItem[] = [
    {
      number: 1,
      title: "Email confirmed",
      description: "Your primary email address is verified.",
      completed: true,
    },
    {
      number: 2,
      title: "Workspace setup",
      description: "Configure your team and default workspace preferences.",
      completed: false,
    },
  ];

  const resolvedSteps = steps || defaultSteps;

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
      <StepsList steps={resolvedSteps} theme={theme} />
      <EmailButton href={dashboardUrl} theme={theme}>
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
