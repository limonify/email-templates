import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { InfoCard } from "../components/info-card.js";
import type { EmailTheme } from "../theme/types.js";

export interface CommentMentionEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  authorName?: string;
  targetName?: string;
  commentBody?: string;
  threadUrl?: string;
  buttonText?: string;
}

export const CommentMentionEmail: React.FC<CommentMentionEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  authorName = "{{ .AuthorName }}",
  targetName = "{{ .TargetName }}",
  commentBody = "@alex Can you review the updated design tokens for the native release?",
  threadUrl = "{{ .ThreadURL }}",
  buttonText = "Reply in thread",
  heading,
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedHeading = heading || `${authorName} mentioned you`;
  const resolvedDescription =
    description || `${authorName} tagged you in a discussion on ${targetName}:`;

  return (
    <EmailLayout
      previewText={commentBody}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro badgeText={badgeText} heading={resolvedHeading} theme={theme}>
        {resolvedDescription}
      </EmailIntro>
      <InfoCard title={authorName} theme={theme}>
        {commentBody}
      </InfoCard>
      <EmailButton href={threadUrl} theme={theme}>
        {buttonText}
      </EmailButton>
    </EmailLayout>
  );
};
