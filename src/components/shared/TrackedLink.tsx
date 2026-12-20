"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";

interface TrackedLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  eventType: "phone" | "whatsapp";
  trackingLocation: string;
  children: ReactNode;
}

export default function TrackedLink({
  eventType,
  trackingLocation,
  onClick,
  children,
  ...rest
}: TrackedLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (eventType === "phone") {
      trackPhoneClick(trackingLocation);
    } else {
      trackWhatsAppClick(trackingLocation);
    }
    onClick?.(e);
  };

  return (
    <a {...rest} onClick={handleClick}>
      {children}
    </a>
  );
}
