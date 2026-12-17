import * as React from "react";
import { Img, Text } from "@react-email/components";
import { paint } from "../theme/tokens.js";
import type { EmailTheme } from "../theme/types.js";

export interface BrandLogoProps {
  appName?: string;
  logoUrl?: string;
  logoWidth?: number | string;
  logoHeight?: number | string;
  logoRadius?: number | string;
  brandNameSize?: string;
  brandNameWeight?: string | number;
  showBrandName?: boolean;
  theme: EmailTheme;
}

const toLength = (value: number | string) =>
  typeof value === "number" ? `${value}px` : value;

/** The sender's logo and name; without a logo, the name's first letter. */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  appName = "Limonify",
  logoUrl = "https://raw.githubusercontent.com/limonify/email-templates/main/.github/assets/logo.png",
  logoWidth = 28,
  logoHeight = 28,
  logoRadius = "8px",
  brandNameSize = "16px",
  brandNameWeight = "600",
  showBrandName = true,
  theme,
}) => {
  const width = toLength(logoWidth);
  const height = toLength(logoHeight);
  const borderRadius = toLength(logoRadius);

  return (
    <table role="presentation" cellPadding={0} cellSpacing={0}>
      <tbody>
        <tr>
          <td style={{ verticalAlign: "middle", width }}>
            {logoUrl ? (
              <Img
                src={logoUrl}
                alt={showBrandName ? "" : appName}
                width={width.replace("px", "")}
                height={height.replace("px", "")}
                style={{
                  display: "block",
                  width,
                  height,
                  borderRadius,
                  border: "none",
                }}
              />
            ) : (
              <div
                {...paint(
                  theme,
                  { bg: "primary", fg: "primary-fg" },
                  {
                    width,
                    height,
                    lineHeight: height,
                    borderRadius,
                    textAlign: "center",
                    fontWeight: 600,
                    fontSize: "14px",
                    fontFamily: theme.fontFamily,
                  },
                )}
              >
                {appName.charAt(0).toUpperCase()}
              </div>
            )}
          </td>
          {showBrandName && appName ? (
            <td style={{ paddingLeft: "10px", verticalAlign: "middle" }}>
              <Text
                {...paint(
                  theme,
                  { fg: "intense" },
                  {
                    fontSize: brandNameSize,
                    lineHeight: "24px",
                    fontWeight: brandNameWeight as any,
                    margin: 0,
                    letterSpacing: "-0.01em",
                    fontFamily: theme.fontFamily,
                  },
                )}
              >
                {appName}
              </Text>
            </td>
          ) : null}
        </tr>
      </tbody>
    </table>
  );
};
