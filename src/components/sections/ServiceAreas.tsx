"use client";

import Link from "next/link";
import { LazyMotion, m } from "framer-motion";
const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);
import { MapPin, ArrowRight, Globe, Phone } from "lucide-react";
import TrackedLink from "../shared/TrackedLink";
import { confirmedAreas } from "@/lib/data/areas";
import { siteConfig } from "@/lib/data/site";

const officeArea = confirmedAreas.find((a) => a.tier === "office");
const serviceTowns = confirmedAreas.filter((a) => a.tier !== "office");

export default function ServiceAreas() {
  return (
    <LazyMotion features={loadFeatures}>
      <section className="bg-[#FFFFFF] py-20 border-b border-[#E5E7EB]" id="areas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left overview column (4 cols) */}
            <div className="lg:col-span-4 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>Service Coverage</span>
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
                Based in {siteConfig.locality}, {siteConfig.city}
              </h2>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Operating from {siteConfig.addressLine}, we visit flats across Vijayawada daily and schedule traveling technicians to {serviceTowns.length} {siteConfig.state} service areas.
              </p>

              <div className="p-4 rounded-2xl bg-[#F1F8E9] border border-[#8BC34A]/50 text-xs sm:text-sm text-[#1F2933] space-y-2">
                <div className="flex items-center gap-2 font-extrabold text-[#161B22]">
                  <Globe className="w-4 h-4 shrink-0" />
                  <span>Nearby town? Ask us about your town.</span>
                </div>
                <p>
                  Call{" "}
                  <TrackedLink
                    eventType="phone"
                    trackingLocation="home_areas_callout"
                    href={siteConfig.telHref}
                    className="font-extrabold text-[#161B22] underline"
                  >
                    {siteConfig.phoneDisplay}
                  </TrackedLink>{" "}
                  ({siteConfig.hours || "Open 24 Hours"}) to book a site inspection visit.
                </p>
              </div>

              <div className="pt-1">
                <Link
                  href="/areas"
                  className="btn-ink inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm"
                >
                  <span>Explore All 20 Coverage Pages</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right coverage grid (8 cols) */}
            <div className="lg:col-span-8 bg-[#FAFAFA] rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] space-y-6">
              {officeArea && (
                <m.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35 }}
                  className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#8BC34A] shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="p-2.5 rounded-xl bg-[#8BC34A] text-[#161B22]">
                        <MapPin className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-extrabold text-[#161B22]">
                          {officeArea.name}, {siteConfig.state} (Head Office)
                        </h3>
                        <span className="text-xs font-semibold text-[#4B5563]">
                          {officeArea.district} District &bull; {siteConfig.locality} Base
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/areas/${officeArea.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#161B22] hover:bg-[#1F2933] text-[#FFFFFF] text-xs font-bold transition-colors"
                    >
                      <span>{officeArea.name} Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {officeArea.tagline}
                  </p>

                  {officeArea.localities.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {officeArea.localities.map((loc) => (
                        <span
                          key={loc}
                          className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FAFAFA] border border-[#E5E7EB] text-[#1F2933]"
                        >
                          {loc}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#4B5563] font-medium">
                      Doorstep sample showcase &amp; measurement available
                    </span>
                    <TrackedLink
                      eventType="phone"
                      trackingLocation="home_area_card"
                      href={siteConfig.telHref}
                      className="inline-flex items-center gap-1.5 font-extrabold text-[#161B22]"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{siteConfig.phoneDisplay}</span>
                    </TrackedLink>
                  </div>
                </m.div>
              )}

              <div className="space-y-3">
                <h3 className="text-sm font-extrabold text-[#161B22] uppercase tracking-wider">
                  {siteConfig.state} Service Areas Covered from {siteConfig.city}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {serviceTowns.map((city, idx) => (
                    <m.div
                      key={city.slug}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.3) }}
                    >
                      <Link
                        href={`/areas/${city.slug}`}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F1F8E9] border border-[#E5E7EB] hover:border-[#8BC34A] text-xs font-bold text-[#161B22] transition-colors shadow-2xs"
                      >
                        <span className="truncate">{city.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 ml-1" />
                      </Link>
                    </m.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
