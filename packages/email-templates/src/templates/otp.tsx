import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { OTPField, type OTPFieldProps } from "../components/otp-field.js";
import { EmailText } from "../components/typography.js";
import type { EmailTheme } from "../theme/types.js";

export interface OTPEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  /** See {@link OTPFieldProps.variant}. */
  codeVariant?: OTPFieldProps["variant"];
  heading?: string;
  description?: string;
  code?: string;
  expiresIn?: string;
  expirationText?: string;
  securityNotice?: string;
  slotWidth?: string | number;
  slotHeight?: string | number;
  digitSize?: string;
  slotSpacing?: string | number;
  slotRadius?: string;
}

export const OTPEmail: React.FC<OTPEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "Sign in verification",
  description = "Use the verification code below to complete your sign in request:",
  code = "{{ .Code }}",
  expiresIn = "{{ .ExpiresIn }}",
  expirationText,
  securityNotice,
  headingSize,
  headingWeight,
  headingLetterSpacing,
  bodySize,
  bodyLineHeight,
  slotWidth,
  slotHeight,
  digitSize,
  slotSpacing,
  slotRadius,
  codeVariant,
  theme,
  ...layoutProps
}) => {
  const resolvedExpiration =
    expirationText || `This code expires in ${expiresIn}.`;
  const resolvedNotice =
    securityNotice ||
    "If you did not request this verification code, you can safely ignore this email.";

  return (
    <EmailLayout
      previewText={`${code} · ${description}`}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro
        badgeText={badgeText}
        heading={heading}
        headingSize={headingSize}
        headingWeight={headingWeight}
        headingLetterSpacing={headingLetterSpacing}
        bodySize={bodySize}
        bodyLineHeight={bodyLineHeight}
        theme={theme}
      >
        {description}
      </EmailIntro>
      <OTPField
        code={code}
        variant={codeVariant}
        slotWidth={slotWidth}
        slotHeight={slotHeight}
        digitSize={digitSize}
        slotSpacing={slotSpacing}
        slotRadius={slotRadius}
        theme={theme}
      />
      <EmailText size="sm" theme={theme}>
        {resolvedExpiration} {resolvedNotice}
      </EmailText>
    </EmailLayout>
  );
};
