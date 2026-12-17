import * as React from "react";
import { render } from "@react-email/render";
import type {
  EmailTheme,
  TemplateEngine,
  BrandingConfig,
} from "../theme/types.js";
import { adaptVariables } from "./adapters.js";
import { getTemplatePropsForLocale } from "../i18n/index.js";

import { OTPEmail } from "../templates/otp.js";
import { PasswordResetEmail } from "../templates/password-reset.js";
import { WelcomeEmail } from "../templates/welcome.js";
import { NotificationEmail } from "../templates/notification.js";
import { PaymentCompletedEmail } from "../templates/payment-completed.js";
import { MagicLinkEmail } from "../templates/magic-link.js";
import { TeamInviteEmail } from "../templates/team-invite.js";
import { SubscriptionCanceledEmail } from "../templates/subscription-canceled.js";
import { ApiKeyCreatedEmail } from "../templates/api-key-created.js";
import { UsageLimitWarningEmail } from "../templates/usage-limit-warning.js";
import { FeedbackRequestEmail } from "../templates/feedback-request.js";
import { ProductUpdateEmail } from "../templates/product-update.js";
import { PaymentFailedEmail } from "../templates/payment-failed.js";
import { TrialEndingEmail } from "../templates/trial-ending.js";
import { AccountDeletionEmail } from "../templates/account-deletion.js";
import { TwoFactorDisabledEmail } from "../templates/two-factor-disabled.js";
import { WeeklyDigestEmail } from "../templates/weekly-digest.js";
import { OrderShippedEmail } from "../templates/order-shipped.js";
import { DeploySucceededEmail } from "../templates/deploy-succeeded.js";
import { DeployFailedEmail } from "../templates/deploy-failed.js";
import { CommentMentionEmail } from "../templates/comment-mention.js";
import { EmailChangeEmail } from "../templates/email-change.js";
import { CartAbandonmentEmail } from "../templates/cart-abandonment.js";
import { IncidentReportEmail } from "../templates/incident-report.js";
import { DailyNewsletterEmail } from "../templates/daily-newsletter.js";
import { AnnouncementEmail } from "../templates/announcement.js";

export type TemplateId =
  | "otp"
  | "password-reset"
  | "magic-link"
  | "email-change"
  | "notification"
  | "announcement"
  | "api-key-created"
  | "two-factor-disabled"
  | "payment-completed"
  | "payment-failed"
  | "trial-ending"
  | "subscription-canceled"
  | "team-invite"
  | "comment-mention"
  | "account-deletion"
  | "welcome"
  | "usage-limit-warning"
  | "weekly-digest"
  | "daily-newsletter"
  | "deploy-succeeded"
  | "deploy-failed"
  | "incident-report"
  | "order-shipped"
  | "cart-abandonment"
  | "feedback-request"
  | "product-update";

export type TemplateGroup =
  | "auth"
  | "billing"
  | "team"
  | "lifecycle"
  | "devops"
  | "newsletter"
  | "commerce";

/** Sidebar order and labels for any UI that lists the registry. */
export const TEMPLATE_GROUPS: Array<{ id: TemplateGroup; label: string }> = [
  { id: "auth", label: "Authentication & Security" },
  { id: "billing", label: "Billing & Subscriptions" },
  { id: "lifecycle", label: "Onboarding & Announcements" },
  { id: "team", label: "Team & Collaboration" },
  { id: "devops", label: "Developer & DevOps" },
  { id: "newsletter", label: "Newsletters & Digests" },
  { id: "commerce", label: "E-Commerce" },
];

export interface TemplateMetadata {
  id: TemplateId;
  group: TemplateGroup;
  name: string;
  description: string;
  filename: string;
  component: (props: any) => React.ReactElement;
}

export const TEMPLATES_REGISTRY: Record<TemplateId, TemplateMetadata> = {
  otp: {
    id: "otp",
    group: "auth",
    name: "OTP / Verification Code",
    description: "Sign in and 2FA authentication code",
    filename: "otp.html",
    component: (props) => React.createElement(OTPEmail, props),
  },
  "password-reset": {
    id: "password-reset",
    group: "auth",
    name: "Password Reset",
    description: "Password reset request with secure action button",
    filename: "password-reset.html",
    component: (props) => React.createElement(PasswordResetEmail, props),
  },
  "magic-link": {
    id: "magic-link",
    group: "auth",
    name: "Magic Link Sign In",
    description: "One-click passwordless login link",
    filename: "magic-link.html",
    component: (props) => React.createElement(MagicLinkEmail, props),
  },
  "email-change": {
    id: "email-change",
    group: "auth",
    name: "Email Change Confirmation",
    description: "Verification link to confirm new primary email address",
    filename: "email-change.html",
    component: (props) => React.createElement(EmailChangeEmail, props),
  },
  notification: {
    id: "notification",
    group: "auth",
    name: "Security Alert / Notification",
    description: "Session alert with device & IP details",
    filename: "notification.html",
    component: (props) => React.createElement(NotificationEmail, props),
  },
  announcement: {
    id: "announcement",
    group: "lifecycle",
    name: "General Announcement / Broadcast",
    description: "Platform announcements, policy updates, and general notices",
    filename: "announcement.html",
    component: (props) => React.createElement(AnnouncementEmail, props),
  },
  "api-key-created": {
    id: "api-key-created",
    group: "auth",
    name: "API Key Created Alert",
    description: "New API token notice with prefix and revocation button",
    filename: "api-key-created.html",
    component: (props) => React.createElement(ApiKeyCreatedEmail, props),
  },
  "two-factor-disabled": {
    id: "two-factor-disabled",
    group: "auth",
    name: "2FA Disabled Alert",
    description: "Critical security alert when 2FA is removed from account",
    filename: "two-factor-disabled.html",
    component: (props) => React.createElement(TwoFactorDisabledEmail, props),
  },
  "payment-completed": {
    id: "payment-completed",
    group: "billing",
    name: "Payment Receipt / Invoice",
    description: "Itemized invoice summary with download action",
    filename: "payment-completed.html",
    component: (props) => React.createElement(PaymentCompletedEmail, props),
  },
  "payment-failed": {
    id: "payment-failed",
    group: "billing",
    name: "Payment Failed / Dunning",
    description: "Declined payment notice with card update action",
    filename: "payment-failed.html",
    component: (props) => React.createElement(PaymentFailedEmail, props),
  },
  "trial-ending": {
    id: "trial-ending",
    group: "billing",
    name: "Trial Ending Reminder",
    description: "Free trial expiration countdown and upgrade notice",
    filename: "trial-ending.html",
    component: (props) => React.createElement(TrialEndingEmail, props),
  },
  "subscription-canceled": {
    id: "subscription-canceled",
    group: "billing",
    name: "Subscription Canceled",
    description: "Cancellation notice with access expiry date and reactivation",
    filename: "subscription-canceled.html",
    component: (props) => React.createElement(SubscriptionCanceledEmail, props),
  },
  "team-invite": {
    id: "team-invite",
    group: "team",
    name: "Team / Workspace Invitation",
    description: "Invite member to team or workspace with role assignment",
    filename: "team-invite.html",
    component: (props) => React.createElement(TeamInviteEmail, props),
  },
  "comment-mention": {
    id: "comment-mention",
    group: "team",
    name: "Comment / Mention Notification",
    description: "Alert when tagged in a discussion or issue thread",
    filename: "comment-mention.html",
    component: (props) => React.createElement(CommentMentionEmail, props),
  },
  "account-deletion": {
    id: "account-deletion",
    group: "auth",
    name: "Account Deletion Scheduled",
    description: "Grace period notice with cancellation button",
    filename: "account-deletion.html",
    component: (props) => React.createElement(AccountDeletionEmail, props),
  },
  welcome: {
    id: "welcome",
    group: "lifecycle",
    name: "Welcome & Onboarding",
    description: "New account confirmation with setup checklist",
    filename: "welcome.html",
    component: (props) => React.createElement(WelcomeEmail, props),
  },
  "usage-limit-warning": {
    id: "usage-limit-warning",
    group: "billing",
    name: "Usage Quota Warning",
    description: "Monthly quota threshold alert with progress meter",
    filename: "usage-limit-warning.html",
    component: (props) => React.createElement(UsageLimitWarningEmail, props),
  },
  "weekly-digest": {
    id: "weekly-digest",
    group: "newsletter",
    name: "Weekly Analytics Digest",
    description: "7-day performance metrics and activity summary",
    filename: "weekly-digest.html",
    component: (props) => React.createElement(WeeklyDigestEmail, props),
  },
  "daily-newsletter": {
    id: "daily-newsletter",
    group: "newsletter",
    name: "Daily Tech Newsletter / Briefing",
    description: "Curated daily briefing with top story and highlight links",
    filename: "daily-newsletter.html",
    component: (props) => React.createElement(DailyNewsletterEmail, props),
  },
  "deploy-succeeded": {
    id: "deploy-succeeded",
    group: "devops",
    name: "Deployment Succeeded",
    description: "Production release notice with branch, commit, and duration",
    filename: "deploy-succeeded.html",
    component: (props) => React.createElement(DeploySucceededEmail, props),
  },
  "deploy-failed": {
    id: "deploy-failed",
    group: "devops",
    name: "Deployment Failed Alert",
    description: "CI/CD build failure notice with error snippet and log link",
    filename: "deploy-failed.html",
    component: (props) => React.createElement(DeployFailedEmail, props),
  },
  "incident-report": {
    id: "incident-report",
    group: "devops",
    name: "Incident / Status Alert",
    description: "System operational status update and affected systems",
    filename: "incident-report.html",
    component: (props) => React.createElement(IncidentReportEmail, props),
  },
  "order-shipped": {
    id: "order-shipped",
    group: "commerce",
    name: "Order Shipped / Tracking",
    description: "Delivery confirmation with tracking number and carrier",
    filename: "order-shipped.html",
    component: (props) => React.createElement(OrderShippedEmail, props),
  },
  "cart-abandonment": {
    id: "cart-abandonment",
    group: "commerce",
    name: "Abandoned Cart Reminder",
    description: "Reminder for unpurchased items with checkout link",
    filename: "cart-abandonment.html",
    component: (props) => React.createElement(CartAbandonmentEmail, props),
  },
  "feedback-request": {
    id: "feedback-request",
    group: "lifecycle",
    name: "Feedback / NPS Survey",
    description: "Customer satisfaction survey request with 1-click rating",
    filename: "feedback-request.html",
    component: (props) => React.createElement(FeedbackRequestEmail, props),
  },
  "product-update": {
    id: "product-update",
    group: "lifecycle",
    name: "Product Update / Changelog",
    description: "Release announcement with feature tags and changelog link",
    filename: "product-update.html",
    component: (props) => React.createElement(ProductUpdateEmail, props),
  },
};

/**
 * Puts the values that are already known into a locale's texts, so that an
 * email sent straight from a server does not greet `{{ .UserName }}`. What is
 * not given stays a placeholder, for the backend to fill in.
 */
function fillPlaceholders<T>(texts: T, values: Record<string, unknown>): T {
  const known = new Map(
    Object.entries(values)
      .filter(([, value]) => ["string", "number"].includes(typeof value))
      .map(([key, value]) => [key.toLowerCase(), String(value)]),
  );
  const fill = (node: unknown): unknown => {
    if (typeof node === "string") {
      return node.replace(
        /\{\{\s*\.(\w+)\s*\}\}/g,
        (placeholder, name: string) =>
          known.get(name.toLowerCase()) ?? placeholder,
      );
    }
    if (Array.isArray(node)) return node.map(fill);
    if (node && typeof node === "object") {
      return Object.fromEntries(
        Object.entries(node).map(([key, value]) => [key, fill(value)]),
      );
    }
    return node;
  };
  return fill(texts) as T;
}

export async function renderTemplateToHtml(
  templateId: TemplateId,
  theme: EmailTheme,
  engine: TemplateEngine = "go",
  branding: BrandingConfig = {},
  customTemplateProps: Record<string, any> = {},
  locale: string = "en",
): Promise<string> {
  const meta = TEMPLATES_REGISTRY[templateId];
  if (!meta) {
    throw new Error(`Unknown template ID: ${templateId}`);
  }

  const given = { ...branding, ...customTemplateProps };
  const mergedProps = {
    theme,
    ...fillPlaceholders(getTemplatePropsForLocale(templateId, locale), given),
    ...given,
  };

  const rawHtml = await render(meta.component(mergedProps), { pretty: true });
  return adaptVariables(rawHtml, engine);
}
