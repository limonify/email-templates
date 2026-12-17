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

export interface TeamInviteEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  inviterName?: string;
  workspaceName?: string;
  role?: string;
  roleLabel?: string;
  workspaceLabel?: string;
  inviteUrl?: string;
  buttonText?: string;
  declineText?: string;
}

export const TeamInviteEmail: React.FC<TeamInviteEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading,
  description,
  inviterName = "{{ .InviterName }}",
  workspaceName = "{{ .WorkspaceName }}",
  role = "{{ .Role }}",
  roleLabel = "Assigned role",
  workspaceLabel = "Workspace",
  inviteUrl = "{{ .InviteURL }}",
  buttonText = "Accept invitation",
  declineText,
  theme,
  ...layoutProps
}) => {
  const resolvedHeading = heading || `Join ${workspaceName}`;
  const resolvedDescription =
    description ||
    `${inviterName} has invited you to join the ${workspaceName} workspace on ${appName}.`;
  const resolvedDecline =
    declineText ||
    "If you were not expecting this invitation, you can safely ignore this email.";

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
      <DetailList
        rows={[
          { label: workspaceLabel, value: workspaceName },
          { label: roleLabel, value: role },
        ]}
        theme={theme}
      />
      <EmailButton href={inviteUrl} theme={theme}>
        {buttonText}
      </EmailButton>
      <EmailText size="sm" margin="20px 0 0" theme={theme}>
        {resolvedDecline}
      </EmailText>
    </EmailLayout>
  );
};
