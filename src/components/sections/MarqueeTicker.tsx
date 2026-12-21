import { MapPin, Clock, Phone, Shield, Eye, Ruler, Award } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { claimsConfig } from "@/lib/data/claims";

const tickerEntries = [
  {
    icon: MapPin,
    label: siteConfig.addressLine,
    pill: "Head Office",
  },
  {
    icon: Clock,
    label: siteConfig.hours || "Open 24 Hours",
    pill: "Scheduling",
  },
  ...(claimsConfig.yearsExperience
    ? [
        {
          icon: Award,
          label: `${claimsConfig.yearsExperience} Experience`,
          pill: "Field Crew",
        },
      ]
    : []),
  ...(claimsConfig.warrantyYears
    ? [
        {
          icon: Shield,
          label: `${claimsConfig.warrantyYears} Years Warranty`,
          pill: "Assured",
        },
      ]
    : []),
  {
    icon: Phone,
    label: siteConfig.phoneDisplay,
    pill: "Call / WhatsApp",
  },
  {
    icon: Shield,
    label: "HDPE Safety Nets & Bird Spikes",
    pill: "Safety Nets",
  },
  {
    icon: Eye,
    label: "SS316 Invisible Grills & Cloth Hangers",
    pill: "Home Upgrades",
  },
  {
    icon: Ruler,
    label: "Doorstep Measurement & Written Quote",
    pill: "On-Site Check",
  },
];

const loopItems = [...tickerEntries, ...tickerEntries, ...tickerEntries];

export default function MarqueeTicker() {
  return (
    <section
      className="w-full bg-[#161B22] border-y border-[#2D333B] py-3 overflow-hidden select-none"
      aria-label="Service highlights ticker"
    >
      <div className="flex w-max">
        <div className="flex shrink-0 items-center animate-krithik-marquee">
          {loopItems.map((entry, idx) => {
            const IconComp = entry.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 px-6 sm:px-8 border-r border-[#2D333B]"
              >
                <IconComp className="w-4 h-4 text-[#8BC34A] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-[#FFFFFF] whitespace-nowrap">
                  {entry.label}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#8BC34A] text-[#161B22] text-[10px] font-extrabold uppercase tracking-wider whitespace-nowrap">
                  {entry.pill}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
