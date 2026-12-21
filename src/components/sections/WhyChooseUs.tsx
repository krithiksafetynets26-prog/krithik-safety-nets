"use client";

import Image from "next/image";
import { LazyMotion, m } from "framer-motion";
const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);
import { Ruler, Eye, Wrench, PhoneCall, Sun, Layers } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { claimsConfig } from "@/lib/data/claims";

const benefitCards = [
  {
    icon: Ruler,
    title: "Exact Site Measurement First",
    description:
      "Every written quote is prepared after measuring actual balcony spans, window reveals, and railing gaps at your flat.",
  },
  {
    icon: Eye,
    title: "Unobstructed Light & Breeze",
    description:
      "Both low-visibility HDPE mesh and slim SS316 stainless cables preserve morning daylight and cross-ventilation.",
  },
  {
    icon: Wrench,
    title: "Flush Anchoring & Clean Up",
    description:
      "Hooks and extruded aluminium channels align neatly with masonry walls, followed by dust cleanup before handover.",
  },
  {
    icon: Layers,
    title: "Samples Brought to Your Flat",
    description:
      "Inspect real polymer twine thickness, nylon-coated SS316 wires, and mounting hardware firsthand before deciding.",
  },
  {
    icon: Sun,
    title: "Suited to Heat & Monsoon Air",
    description:
      "UV-treated cordage and marine-grade SS316 wire cores handle harsh summer sun and coastal Andhra humidity reliably.",
  },
  {
    icon: PhoneCall,
    title: "Single Direct Contact Point",
    description: `Call ${siteConfig.phoneDisplay} anytime from ${siteConfig.locality}, ${siteConfig.city} for scheduling or follow-ups.`,
  },
];

export default function WhyChooseUs() {
  return (
    <LazyMotion features={loadFeatures}>
      <section className="bg-[#FAFAFA] py-20 border-b border-[#E5E7EB]" id="why-krithik">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
            {/* Left overlapping 2-image composition */}
            <m.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="relative h-[440px] sm:h-[520px] w-full"
            >
              <div className="relative w-[90%] h-[88%] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-lg bg-[#FFFFFF]">
                <Image
                  src="/images/services/krithik-ap-balcony-invisible-grill.webp"
                  alt="Real multi-storey apartment balcony protected with tensioned SS316 invisible grill wires"
                  width={1200}
                  height={800}
                  sizes="(max-width: 1024px) 200px, 45vw"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute bottom-0 right-0 w-[56%] h-[52%] rounded-3xl overflow-hidden border-4 border-[#FFFFFF] shadow-xl bg-[#FFFFFF]">
                <Image
                  src="/images/services/krithik-ap-ceiling-cloth-hanger.webp"
                  alt="Real ceiling-mounted stainless steel pulley cloth hanger fitted neatly over a balcony"
                  width={1200}
                  height={800}
                  sizes="(max-width: 1024px) 160px, 25vw"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute top-4 right-2 sm:right-4 bg-[#161B22] text-[#FFFFFF] px-5 py-3.5 rounded-2xl shadow-xl border border-[#2D333B]">
                <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#8BC34A]">
                  {claimsConfig.yearsExperience
                    ? `${claimsConfig.yearsExperience} Experience`
                    : siteConfig.hours || "Open 24 Hours"}
                </span>
                <span className="text-sm font-extrabold text-[#FFFFFF]">
                  {claimsConfig.warrantyYears
                    ? `${claimsConfig.warrantyYears} Years Warranty`
                    : `${siteConfig.locality}, ${siteConfig.city} Base`}
                </span>
              </div>
            </m.div>

            {/* Right heading + 6 benefit cards */}
            <div className="space-y-8">
              <div className="space-y-2.5">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
                  Why Homeowners Choose Krithik
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
                  Focused Workmanship Without Guesswork
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563]">
                  Practical balcony and window enclosures tailored around residential apartment rules across {siteConfig.state}.
                </p>
                {(claimsConfig.yearsExperience || claimsConfig.warrantyYears) && (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {claimsConfig.yearsExperience && (
                      <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#161B22] text-[#8BC34A] text-xs font-extrabold tracking-wide">
                        {claimsConfig.yearsExperience} Field Experience
                      </span>
                    )}
                    {claimsConfig.warrantyYears && (
                      <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#8BC34A] text-[#161B22] text-xs font-extrabold tracking-wide">
                        {claimsConfig.warrantyYears} Years Warranty Support
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {benefitCards.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <m.div
                      key={item.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#E5E7EB] hover:border-[#8BC34A] transition-colors flex flex-col gap-2.5 shadow-2xs"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F1F8E9] border border-[#8BC34A]/50 text-[#161B22] flex items-center justify-center">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-extrabold text-[#161B22]">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                        {item.description}
                      </p>
                    </m.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
