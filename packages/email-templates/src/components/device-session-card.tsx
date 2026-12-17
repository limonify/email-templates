import * as React from "react";
import type { EmailTheme } from "../theme/types.js";
import { DetailList } from "./detail-list.js";

export interface DeviceSessionLabels {
  title?: string;
  device?: string;
  location?: string;
  ipAddress?: string;
  timestamp?: string;
}

export interface DeviceSessionProps {
  device?: string;
  browser?: string;
  location?: string;
  ipAddress?: string;
  timestamp?: string;
  labels?: DeviceSessionLabels;
  theme: EmailTheme;
}

/** Where and on what a sign-in happened. A detail left empty is left out. */
export const DeviceSessionCard: React.FC<DeviceSessionProps> = ({
  device = "macOS (Safari)",
  browser,
  location = "San Francisco, CA, United States",
  ipAddress = "192.0.2.1",
  timestamp = "Just now",
  labels = {},
  theme,
}) => (
  <DetailList
    title={labels.title ?? "Session details"}
    rows={[
      {
        label: labels.device ?? "Device",
        value: [device, browser].filter(Boolean).join(", "),
      },
      { label: labels.location ?? "Location", value: location },
      { label: labels.ipAddress ?? "IP address", value: ipAddress, mono: true },
      { label: labels.timestamp ?? "Time", value: timestamp },
    ].filter((row) => row.value)}
    theme={theme}
  />
);
