import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { DetailList } from "../components/detail-list.js";
import type { EmailTheme } from "../theme/types.js";

export interface OrderShippedEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  orderId?: string;
  trackingNumber?: string;
  trackingLabel?: string;
  carrier?: string;
  carrierLabel?: string;
  estDelivery?: string;
  estDeliveryLabel?: string;
  trackingUrl?: string;
  buttonText?: string;
}

export const OrderShippedEmail: React.FC<OrderShippedEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText = "Shipped",
  heading = "Your order is on the way",
  orderId = "{{ .OrderID }}",
  trackingNumber = "{{ .TrackingNumber }}",
  trackingLabel = "Tracking number",
  carrier = "DHL Express",
  carrierLabel = "Carrier",
  estDelivery = "Thursday, Sept 3",
  estDeliveryLabel = "Estimated delivery",
  trackingUrl = "{{ .TrackingURL }}",
  buttonText = "Track shipment",
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    `Your order ${orderId} has been packed and handed over to ${carrier}.`;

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
          { label: estDeliveryLabel, value: estDelivery, strong: true },
          { label: carrierLabel, value: carrier },
          { label: trackingLabel, value: trackingNumber, mono: true },
        ]}
        theme={theme}
      />
      <EmailButton href={trackingUrl} theme={theme}>
        {buttonText}
      </EmailButton>
    </EmailLayout>
  );
};
