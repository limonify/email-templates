import type {
  SupportedLocale,
  EmailLocaleDictionary,
  DeepPartial,
} from "./types.js";
import { enLocale } from "./locales/en.js";
import { trLocale } from "./locales/tr.js";
import { deLocale } from "./locales/de.js";
import { esLocale } from "./locales/es.js";
import { frLocale } from "./locales/fr.js";

export * from "./types.js";

export const LOCALES_REGISTRY: Record<
  string,
  { name: string; flag: string; dict: EmailLocaleDictionary }
> = {
  en: { name: "English", flag: "🇺🇸", dict: enLocale },
  tr: { name: "Türkçe", flag: "🇹🇷", dict: trLocale },
  de: { name: "Deutsch", flag: "🇩🇪", dict: deLocale },
  es: { name: "Español", flag: "🇪🇸", dict: esLocale },
  fr: { name: "Français", flag: "🇫🇷", dict: frLocale },
};

// In-memory registry of custom translations/overrides
const customOverrides: Record<string, DeepPartial<EmailLocaleDictionary>> = {};

export function registerCustomLocale(
  locale: string,
  dict: DeepPartial<EmailLocaleDictionary>,
  name?: string,
  flag?: string,
) {
  const clean = locale.toLowerCase();
  customOverrides[clean] = deepMerge(customOverrides[clean] || {}, dict);

  if (!LOCALES_REGISTRY[clean]) {
    LOCALES_REGISTRY[clean] = {
      name: name || locale.toUpperCase(),
      flag: flag || "🌐",
      dict: deepMerge(enLocale, dict) as EmailLocaleDictionary,
    };
  } else {
    LOCALES_REGISTRY[clean].dict = deepMerge(
      LOCALES_REGISTRY[clean].dict,
      dict,
    ) as EmailLocaleDictionary;
  }
}

function deepMerge(target: any, source: any): any {
  const output = { ...target };
  if (source && typeof source === "object") {
    for (const key of Object.keys(source)) {
      if (
        source[key] &&
        typeof source[key] === "object" &&
        !Array.isArray(source[key])
      ) {
        output[key] = deepMerge(target[key] || {}, source[key]);
      } else if (source[key] !== undefined) {
        output[key] = source[key];
      }
    }
  }
  return output;
}

export function getLocaleDictionary(
  locale: string = "en",
): EmailLocaleDictionary {
  const clean = locale.toLowerCase();
  const base =
    LOCALES_REGISTRY[clean]?.dict ||
    LOCALES_REGISTRY[clean.slice(0, 2)]?.dict ||
    enLocale;
  const overrides =
    customOverrides[clean] || customOverrides[clean.slice(0, 2)];
  return overrides
    ? (deepMerge(base, overrides) as EmailLocaleDictionary)
    : base;
}

function sessionLabels(dict: EmailLocaleDictionary) {
  return {
    title: dict.notification.sessionTitle,
    device: dict.notification.deviceLabel,
    location: dict.notification.locationLabel,
    ipAddress: dict.notification.ipLabel,
    timestamp: dict.notification.timeLabel,
  };
}

/** The texts of the layout itself: its footer, and the message's language. */
export function getLayoutPropsForLocale(locale: string = "en") {
  const { layout } = getLocaleDictionary(locale);
  return {
    lang: locale.toLowerCase(),
    supportText: layout.supportText,
    supportLinkText: layout.contactSupport,
    unsubscribeText: layout.unsubscribe,
  };
}

export function getTemplatePropsForLocale(
  templateId: string,
  locale: string = "en",
): Record<string, any> {
  return {
    ...getLayoutPropsForLocale(locale),
    ...getTemplateTexts(templateId, getLocaleDictionary(locale)),
  };
}

function getTemplateTexts(
  templateId: string,
  dict: EmailLocaleDictionary,
): Record<string, any> {
  switch (templateId) {
    case "otp":
      return {
        badgeText: dict.otp.badgeText,
        heading: dict.otp.heading,
        description: dict.otp.description,
        expirationText: dict.otp.expirationText,
        securityNotice: dict.otp.securityNotice,
      };
    case "password-reset":
      return {
        badgeText: dict.passwordReset.badgeText,
        heading: dict.passwordReset.heading,
        description: dict.passwordReset.description,
        buttonText: dict.passwordReset.buttonText,
        securityNoticeText: dict.passwordReset.securityNoticeText,
      };
    case "welcome":
      return {
        badgeText: dict.welcome.badgeText,
        heading: dict.welcome.heading,
        description: dict.welcome.description,
        buttonText: dict.welcome.buttonText,
        footerText: dict.welcome.footerText,
        steps: [
          {
            number: 1,
            title: dict.welcome.step1Title,
            description: dict.welcome.step1Desc,
            completed: true,
          },
          {
            number: 2,
            title: dict.welcome.step2Title,
            description: dict.welcome.step2Desc,
            completed: false,
          },
          {
            number: 3,
            title: dict.welcome.step3Title,
            description: dict.welcome.step3Desc,
            completed: false,
          },
        ],
      };
    case "notification":
      return {
        badgeText: dict.notification.badgeText,
        greeting: dict.notification.greeting,
        actionText: dict.notification.actionText,
        sessionLabels: sessionLabels(dict),
      };
    case "payment-completed":
      return {
        badgeText: dict.paymentCompleted.badgeText,
        heading: dict.paymentCompleted.heading,
        description: dict.paymentCompleted.description,
        orderIdLabel: dict.paymentCompleted.orderIdLabel,
        dateLabel: dict.paymentCompleted.dateLabel,
        planLabel: dict.paymentCompleted.planLabel,
        paymentMethodLabel: dict.paymentCompleted.paymentMethodLabel,
        subtotalLabel: dict.paymentCompleted.subtotalLabel,
        taxLabel: dict.paymentCompleted.taxLabel,
        amountLabel: dict.paymentCompleted.amountLabel,
        buttonText: dict.paymentCompleted.buttonText,
      };
    case "magic-link":
      return {
        badgeText: dict.magicLink.badgeText,
        heading: dict.magicLink.heading,
        description: dict.magicLink.description,
        buttonText: dict.magicLink.buttonText,
        securityNoticeText: dict.magicLink.securityNoticeText,
      };
    case "team-invite":
      return {
        badgeText: dict.teamInvite.badgeText,
        heading: dict.teamInvite.heading,
        description: dict.teamInvite.description,
        roleLabel: dict.teamInvite.roleLabel,
        workspaceLabel: dict.teamInvite.workspaceLabel,
        buttonText: dict.teamInvite.buttonText,
        declineText: dict.teamInvite.declineText,
      };
    case "subscription-canceled":
      return {
        badgeText: dict.subscriptionCanceled.badgeText,
        heading: dict.subscriptionCanceled.heading,
        description: dict.subscriptionCanceled.description,
        planLabel: dict.subscriptionCanceled.planLabel,
        expiryLabel: dict.subscriptionCanceled.expiryLabel,
        reactivateButtonText: dict.subscriptionCanceled.reactivateButtonText,
        feedbackText: dict.subscriptionCanceled.feedbackText,
      };
    case "api-key-created":
      return {
        badgeText: dict.apiKeyCreated.badgeText,
        heading: dict.apiKeyCreated.heading,
        description: dict.apiKeyCreated.description,
        keyNameLabel: dict.apiKeyCreated.keyNameLabel,
        keyPrefixLabel: dict.apiKeyCreated.keyPrefixLabel,
        createdLabel: dict.apiKeyCreated.createdLabel,
        revokeButtonText: dict.apiKeyCreated.revokeButtonText,
        securityNotice: dict.apiKeyCreated.securityNotice,
      };
    case "usage-limit-warning":
      return {
        badgeText: dict.usageLimitWarning.badgeText,
        heading: dict.usageLimitWarning.heading,
        description: dict.usageLimitWarning.description,
        usageLabel: dict.usageLimitWarning.usageLabel,
        limitLabel: dict.usageLimitWarning.limitLabel,
        resetDateLabel: dict.usageLimitWarning.resetDateLabel,
        upgradeButtonText: dict.usageLimitWarning.upgradeButtonText,
      };
    case "feedback-request":
      return {
        badgeText: dict.feedbackRequest.badgeText,
        heading: dict.feedbackRequest.heading,
        description: dict.feedbackRequest.description,
        buttonText: dict.feedbackRequest.buttonText,
        footerText: dict.feedbackRequest.footerText,
      };
    case "product-update":
      return {
        badgeText: dict.productUpdate.badgeText,
        heading: dict.productUpdate.heading,
        description: dict.productUpdate.description,
        buttonText: dict.productUpdate.buttonText,
      };
    case "payment-failed":
      return {
        badgeText: dict.paymentFailed.badgeText,
        heading: dict.paymentFailed.heading,
        description: dict.paymentFailed.description,
        amountLabel: dict.paymentFailed.amountLabel,
        retryDateLabel: dict.paymentFailed.retryDateLabel,
        buttonText: dict.paymentFailed.buttonText,
        noticeText: dict.paymentFailed.noticeText,
      };
    case "trial-ending":
      return {
        badgeText: dict.trialEnding.badgeText,
        heading: dict.trialEnding.heading,
        description: dict.trialEnding.description,
        daysLeftLabel: dict.trialEnding.daysLeftLabel,
        daysLeftValue: dict.trialEnding.daysLeftValue,
        expiryDateLabel: dict.trialEnding.expiryDateLabel,
        buttonText: dict.trialEnding.buttonText,
      };
    case "account-deletion":
      return {
        badgeText: dict.accountDeletion.badgeText,
        heading: dict.accountDeletion.heading,
        description: dict.accountDeletion.description,
        scheduledDateLabel: dict.accountDeletion.scheduledDateLabel,
        cancelButtonText: dict.accountDeletion.cancelButtonText,
        warningText: dict.accountDeletion.warningText,
      };
    case "two-factor-disabled":
      return {
        badgeText: dict.twoFactorDisabled.badgeText,
        heading: dict.twoFactorDisabled.heading,
        description: dict.twoFactorDisabled.description,
        actionText: dict.twoFactorDisabled.actionText,
        sessionLabels: sessionLabels(dict),
        securityWarning: dict.twoFactorDisabled.securityWarning,
      };
    case "weekly-digest":
      return {
        badgeText: dict.weeklyDigest.badgeText,
        heading: dict.weeklyDigest.heading,
        description: dict.weeklyDigest.description,
        buttonText: dict.weeklyDigest.buttonText,
      };
    case "order-shipped":
      return {
        badgeText: dict.orderShipped.badgeText,
        heading: dict.orderShipped.heading,
        description: dict.orderShipped.description,
        trackingLabel: dict.orderShipped.trackingLabel,
        carrierLabel: dict.orderShipped.carrierLabel,
        estDeliveryLabel: dict.orderShipped.estDeliveryLabel,
        buttonText: dict.orderShipped.buttonText,
      };
    case "deploy-succeeded":
      return {
        badgeText: dict.deploySucceeded.badgeText,
        heading: dict.deploySucceeded.heading,
        description: dict.deploySucceeded.description,
        branchLabel: dict.deploySucceeded.branchLabel,
        commitLabel: dict.deploySucceeded.commitLabel,
        commitMessageLabel: dict.deploySucceeded.commitMessageLabel,
        durationLabel: dict.deploySucceeded.durationLabel,
        buttonText: dict.deploySucceeded.buttonText,
      };
    case "deploy-failed":
      return {
        badgeText: dict.deployFailed.badgeText,
        heading: dict.deployFailed.heading,
        description: dict.deployFailed.description,
        branchLabel: dict.deployFailed.branchLabel,
        commitLabel: dict.deployFailed.commitLabel,
        errorLabel: dict.deployFailed.errorLabel,
        buttonText: dict.deployFailed.buttonText,
      };
    case "comment-mention":
      return {
        badgeText: dict.commentMention.badgeText,
        heading: dict.commentMention.heading,
        description: dict.commentMention.description,
        buttonText: dict.commentMention.buttonText,
      };
    case "email-change":
      return {
        badgeText: dict.emailChange.badgeText,
        heading: dict.emailChange.heading,
        description: dict.emailChange.description,
        buttonText: dict.emailChange.buttonText,
        securityNotice: dict.emailChange.securityNotice,
      };
    case "cart-abandonment":
      return {
        badgeText: dict.cartAbandonment.badgeText,
        heading: dict.cartAbandonment.heading,
        description: dict.cartAbandonment.description,
        totalLabel: dict.cartAbandonment.totalLabel,
        buttonText: dict.cartAbandonment.buttonText,
      };
    case "incident-report":
      return {
        badgeText: dict.incidentReport.badgeText,
        heading: dict.incidentReport.heading,
        description: dict.incidentReport.description,
        statusLabel: dict.incidentReport.statusLabel,
        affectedLabel: dict.incidentReport.affectedLabel,
        buttonText: dict.incidentReport.buttonText,
      };
    case "daily-newsletter":
      return {
        badgeText: dict.dailyNewsletter.badgeText,
        heading: dict.dailyNewsletter.heading,
        description: dict.dailyNewsletter.description,
        topStoryLabel: dict.dailyNewsletter.topStoryLabel,
        readMoreText: dict.dailyNewsletter.readMoreText,
        curatedLabel: dict.dailyNewsletter.curatedLabel,
        footerNote: dict.dailyNewsletter.footerNote,
      };
    case "announcement":
      return {
        badgeText: dict.announcement.badgeText,
        heading: dict.announcement.heading,
        description: dict.announcement.description,
        buttonText: dict.announcement.buttonText,
      };
    default:
      return {};
  }
}
