// Browser-safe entry point.
//
// Everything reachable from here must stay free of `node:*` imports and Bun
// globals: the studio app renders emails client-side from this module, and
// `bun run check:web` fails the build if a node dependency creeps back in.
// Node-only modules (config loader, CSS file reader, preview server, locale
// directory loader) are re-exported from `index.ts` instead.

export * from "./theme/types.js";
export * from "./theme/defaults.js";
export * from "./theme/parser.js";
export * from "./theme/tokens.js";
export * from "./i18n/index.js";
export * from "./generator/render.js";
export * from "./generator/adapters.js";

// Limonify UI Email Component Suite
export * from "./components/email-layout.js";
export * from "./components/brand-logo.js";
export * from "./components/badge.js";
export * from "./components/button.js";
export * from "./components/code-box.js";
export * from "./components/otp-field.js";
export * from "./components/steps-list.js";
export * from "./components/device-session-card.js";
export * from "./components/gradient-glow.js";
export * from "./components/info-card.js";
export * from "./components/typography.js";
export * from "./components/detail-list.js";
export * from "./components/entry-list.js";
export * from "./components/stat-grid.js";
export * from "./components/meter.js";

// Templates (26 Production-Grade SaaS & Newsletter Templates)
export * from "./templates/otp.js";
export * from "./templates/password-reset.js";
export * from "./templates/magic-link.js";
export * from "./templates/email-change.js";
export * from "./templates/notification.js";
export * from "./templates/announcement.js";
export * from "./templates/api-key-created.js";
export * from "./templates/two-factor-disabled.js";
export * from "./templates/payment-completed.js";
export * from "./templates/payment-failed.js";
export * from "./templates/trial-ending.js";
export * from "./templates/subscription-canceled.js";
export * from "./templates/team-invite.js";
export * from "./templates/comment-mention.js";
export * from "./templates/account-deletion.js";
export * from "./templates/welcome.js";
export * from "./templates/usage-limit-warning.js";
export * from "./templates/weekly-digest.js";
export * from "./templates/daily-newsletter.js";
export * from "./templates/deploy-succeeded.js";
export * from "./templates/deploy-failed.js";
export * from "./templates/incident-report.js";
export * from "./templates/order-shipped.js";
export * from "./templates/cart-abandonment.js";
export * from "./templates/feedback-request.js";
export * from "./templates/product-update.js";

// Document model (editor-authored templates)
export * from "./document/types.js";
export * from "./document/blocks.js";
export * from "./document/render.js";
export * from "./document/presets.js";
