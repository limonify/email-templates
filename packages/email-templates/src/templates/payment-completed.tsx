import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { DetailList } from "../components/detail-list.js";
import type { EmailTheme } from "../theme/types.js";

export interface PaymentItemRow {
  label: string;
  value: string;
}

export interface PaymentCompletedEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  subtotalLabel?: string;
  taxLabel?: string;
  heading?: string;
  description?: string;
  userName?: string;
  orderId?: string;
  orderIdLabel?: string;
  date?: string;
  dateLabel?: string;
  planName?: string;
  planLabel?: string;
  paymentMethod?: string;
  paymentMethodLabel?: string;
  subtotal?: string;
  tax?: string;
  amount?: string;
  amountLabel?: string;
  receiptUrl?: string;
  buttonText?: string;
  customRows?: PaymentItemRow[];
}

export const PaymentCompletedEmail: React.FC<PaymentCompletedEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText = "Paid",
  heading = "Payment receipt",
  userName = "{{ .UserName }}",
  orderId = "{{ .OrderID }}",
  orderIdLabel = "Invoice",
  amount = "{{ .Amount }}",
  amountLabel = "Total paid",
  subtotal,
  tax,
  paymentMethod = "Visa •••• 4242",
  paymentMethodLabel = "Payment method",
  receiptUrl = "{{ .ReceiptURL }}",
  buttonText = "Download invoice (PDF)",
  planName = "{{ .PlanName }}",
  planLabel = "Item",
  date = "{{ .Date }}",
  dateLabel = "Date",
  description,
  customRows,
  subtotalLabel = "Subtotal",
  taxLabel = "Tax",
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `Your payment for ${planName} has been processed successfully.`;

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
          { label: orderIdLabel, value: orderId, mono: true },
          { label: dateLabel, value: date },
          { label: planLabel, value: planName },
          { label: paymentMethodLabel, value: paymentMethod },
          ...(subtotal ? [{ label: subtotalLabel, value: subtotal }] : []),
          ...(tax ? [{ label: taxLabel, value: tax }] : []),
          ...(customRows ?? []),
          { label: amountLabel, value: amount, strong: true },
        ]}
        theme={theme}
      />
      {receiptUrl ? (
        <EmailButton href={receiptUrl} theme={theme}>
          {buttonText}
        </EmailButton>
      ) : null}
    </EmailLayout>
  );
};
