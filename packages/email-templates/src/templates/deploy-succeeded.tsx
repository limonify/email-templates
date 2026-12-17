import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { DetailList } from "../components/detail-list.js";
import type { EmailTheme } from "../theme/types.js";

export interface DeploySucceededEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  commitMessageLabel?: string;
  heading?: string;
  description?: string;
  projectName?: string;
  branch?: string;
  branchLabel?: string;
  commitHash?: string;
  commitLabel?: string;
  commitMessage?: string;
  duration?: string;
  durationLabel?: string;
  deployUrl?: string;
  buttonText?: string;
}

export const DeploySucceededEmail: React.FC<DeploySucceededEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText = "Deployed",
  heading = "Production deployment successful",
  projectName = "{{ .ProjectName }}",
  branch = "main",
  branchLabel = "Branch",
  commitHash = "8af2614",
  commitLabel = "Commit",
  commitMessage = "feat: integrate design system tokens v2",
  duration = "38s",
  durationLabel = "Build time",
  deployUrl = "{{ .DeployURL }}",
  buttonText = "View deployment",
  description,
  commitMessageLabel = "Message",
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `Your project ${projectName} was successfully built and deployed to production.`;

  return (
    <EmailLayout
      previewText={resolvedDescription}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro
        badgeText={badgeText}
        badgeVariant="success"
        heading={heading}
        theme={theme}
      >
        {resolvedDescription}
      </EmailIntro>
      <DetailList
        rows={[
          ...(commitMessage
            ? [{ label: commitMessageLabel, value: commitMessage }]
            : []),
          { label: branchLabel, value: branch, mono: true },
          { label: commitLabel, value: commitHash, mono: true },
          { label: durationLabel, value: duration },
        ]}
        theme={theme}
      />
      <EmailButton href={deployUrl} theme={theme}>
        {buttonText}
      </EmailButton>
    </EmailLayout>
  );
};
