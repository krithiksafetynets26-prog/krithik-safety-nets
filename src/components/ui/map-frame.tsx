"use client";

import { siteConfig } from "@/lib/data/site";

interface MapFrameProps {
  areaName?: string;
  className?: string;
}

export default function MapFrame({ areaName = siteConfig.addressLine, className = "" }: MapFrameProps) {
  const query =
    areaName === siteConfig.addressLine
      ? siteConfig.addressLine
      : `${areaName}, ${siteConfig.state}`;

  const mapSearchUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className={`relative w-full h-[350px] rounded-3xl overflow-hidden shadow-xs border border-[#E5E7EB] ${className}`}>
      <iframe
        title={`${siteConfig.name} Service Area Map - ${areaName}`}
        src={mapSearchUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full filter contrast-[0.95]"
      ></iframe>
    </div>
  );
}
