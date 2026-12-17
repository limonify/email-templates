import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { DetailList } from "../components/detail-list.js";
import { CodeBox } from "../components/code-box.js";
import type { EmailTheme } from "../theme/types.js";

export interface DeployFailedEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  projectName?: string;
  branch?: string;
  branchLabel?: string;
  commitHash?: string;
  commitLabel?: string;
  exitStatus?: string;
  errorLabel?: string;
  errorSnippet?: string;
  logsUrl?: string;
  buttonText?: string;
}

export const DeployFailedEmail: React.FC<DeployFailedEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText = "Build failed",
  heading = "Deployment build failed",
  projectName = "{{ .ProjectName }}",
  branch = "main",
  branchLabel = "Branch",
  commitHash = "f1ddcd3",
  commitLabel = "Commit",
  exitStatus = "Command failed with exit code 1 (tsc)",
  errorLabel = "Build exit status",
  errorSnippet = "error TS2322: Type 'string' is not assignable to type 'number'.\n  src/components/table.tsx:42:15",
  logsUrl = "{{ .LogsURL }}",
  buttonText = "Inspect build logs",
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `Deployment failed during the build phase for ${projectName} on branch ${branch}.`;

  return (
    <EmailLayout
      previewText={resolvedDescription}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro
        badgeText={badgeText}
        badgeVariant="error"
        heading={heading}
        theme={theme}
      >
        {resolvedDescription}
      </EmailIntro>
      <DetailList
        rows={[
          { label: branchLabel, value: branch, mono: true },
          { label: commitLabel, value: commitHash, mono: true },
          { label: errorLabel, value: exitStatus, tone: "error" },
        ]}
        theme={theme}
      >
        {errorSnippet ? (
          <CodeBox
            code={errorSnippet}
            variant="log"
            tone="error"
            margin="4px 0 12px"
            theme={theme}
          />
        ) : null}
      </DetailList>
      <EmailButton href={logsUrl} theme={theme}>
        {buttonText}
      </EmailButton>
    </EmailLayout>
  );
};
