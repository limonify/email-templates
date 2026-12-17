import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { DetailList } from "../components/detail-list.js";
import type { EmailTheme } from "../theme/types.js";

export interface IncidentReportEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  incidentTitle?: string;
  status?: string;
  statusLabel?: string;
  affectedServices?: string;
  affectedLabel?: string;
  statusUrl?: string;
  buttonText?: string;
  description?: string;
}

export const IncidentReportEmail: React.FC<IncidentReportEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText = "Service alert",
  incidentTitle = "Investigating elevated API error rates",
  status = "Investigating",
  statusLabel = "Current status",
  affectedServices = "API Gateway, Webhooks (EU Region)",
  affectedLabel = "Impacted systems",
  statusUrl = "https://status.limonify.com",
  buttonText = "View live status page",
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `Our engineering team is actively investigating an operational incident affecting ${appName} infrastructure.`;

  return (
    <EmailLayout
      previewText={resolvedDescription}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro
        badgeText={badgeText}
        badgeVariant="warning"
        heading={incidentTitle}
        theme={theme}
      >
        {resolvedDescription}
      </EmailIntro>
      <DetailList
        rows={[
          { label: statusLabel, value: status, strong: true, tone: "warning" },
          { label: affectedLabel, value: affectedServices },
        ]}
        theme={theme}
      />
      <EmailButton href={statusUrl} theme={theme}>
        {buttonText}
      </EmailButton>
    </EmailLayout>
  );
};
