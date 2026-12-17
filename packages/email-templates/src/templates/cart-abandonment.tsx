import * as React from "react";
import {
  EmailLayout,
  EmailIntro,
  type EmailLayoutProps,
} from "../components/email-layout.js";
import { EmailButton } from "../components/button.js";
import { DetailList } from "../components/detail-list.js";
import type { EmailTheme } from "../theme/types.js";

export interface CartItem {
  name: string;
  quantity: number | string;
  price: string;
}

export interface CartAbandonmentEmailProps extends Partial<
  Omit<EmailLayoutProps, "children" | "theme">
> {
  theme: EmailTheme;
  heading?: string;
  description?: string;
  cartTotal?: string;
  totalLabel?: string;
  checkoutUrl?: string;
  buttonText?: string;
  items?: CartItem[];
}

export const CartAbandonmentEmail: React.FC<CartAbandonmentEmailProps> = ({
  appName = "{{ .AppName }}",
  badgeText,
  heading = "You left items in your cart",
  cartTotal = "{{ .CartTotal }}",
  totalLabel = "Cart subtotal",
  checkoutUrl = "{{ .CheckoutURL }}",
  buttonText = "Complete checkout",
  items,
  description,
  theme,
  ...layoutProps
}) => {
  const resolvedDescription =
    description ||
    "The items in your shopping cart are reserved for a limited time. Complete your order before items sell out.";

  const defaultItems: CartItem[] = [
    {
      name: "Limonify UI Team License (Annual)",
      quantity: 1,
      price: "$199.00",
    },
  ];

  const resolvedItems = items || defaultItems;

  return (
    <EmailLayout
      previewText={resolvedDescription}
      appName={appName}
      theme={theme}
      {...layoutProps}
    >
      <EmailIntro badgeText={badgeText} heading={heading} theme={theme}>
        {resolvedDescription}
      </EmailIntro>
      <DetailList
        rows={[
          ...resolvedItems.map((item) => ({
            label: (
              <>
                {item.name}
                {Number(item.quantity) === 1 ? null : ` × ${item.quantity}`}
              </>
            ),
            value: item.price,
          })),
          { label: totalLabel, value: cartTotal, strong: true },
        ]}
        theme={theme}
      />
      <EmailButton href={checkoutUrl} theme={theme}>
        {buttonText}
      </EmailButton>
    </EmailLayout>
  );
};
