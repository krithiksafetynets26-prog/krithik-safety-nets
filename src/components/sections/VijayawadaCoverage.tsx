import Link from "next/link";
import { MapPin, ArrowRight, Phone } from "lucide-react";
import TrackedLink from "../shared/TrackedLink";
import { confirmedAreas } from "@/lib/data/areas";
import { siteConfig } from "@/lib/data/site";

export default function VijayawadaCoverage() {
  return (
    <section className="bg-[#FAFAFA] py-20 border-b border-[#E5E7EB]" id="areas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Service Coverage</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
              Based in {siteConfig.locality}, {siteConfig.city}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              We visit residential apartments and independent houses across {siteConfig.city} for balcony and window measurements and clean installations.
            </p>
            <div className="p-4 rounded-2xl bg-[#F1F8E9] border border-[#8BC34A]/50 text-xs sm:text-sm text-[#1F2933] space-y-2">
              <p className="font-bold text-[#161B22]">
                Located in a nearby town? Ask us about your town.
              </p>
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
                to check whether a team visit can be scheduled outside {siteConfig.city}.
              </p>
            </div>
            <div className="pt-1">
              <Link
                href="/areas"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-[#161B22] hover:underline"
              >
                <span>Open Coverage Directory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {confirmedAreas
              .filter((area) => area.tier === "office")
              .map((area) => (
                <div
                  key={area.slug}
                  className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-xs space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="p-2 rounded-xl bg-[#8BC34A] text-[#161B22]">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <div>
                        <h3 className="text-lg font-extrabold text-[#161B22]">
                          {area.name}, {siteConfig.state} (Head Office)
                        </h3>
                        <span className="text-xs font-semibold text-[#4B5563]">
                          {area.district} District
                        </span>
                      </div>
                    </div>
                    <Link
                      href={`/areas/${area.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#161B22] hover:bg-[#1F2933] text-[#FFFFFF] text-xs font-bold transition-colors"
                    >
                      <span>Explore {area.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {area.tagline}
                  </p>

                  {area.localities.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {area.localities.map((loc) => (
                        <span
                          key={loc}
                          className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FAFAFA] border border-[#E5E7EB] text-[#1F2933]"
                        >
                          {loc}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[#4B5563] font-medium">
                      Doorstep measurement &amp; sample check available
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
                </div>
              ))}

            {confirmedAreas.some((area) => area.tier !== "office") && (
              <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#E5E7EB] space-y-4">
                <h3 className="text-sm font-extrabold text-[#161B22]">
                  {siteConfig.state} Service Areas Served from {siteConfig.city}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {confirmedAreas
                    .filter((area) => area.tier !== "office")
                    .map((city) => (
                      <Link
                        key={city.slug}
                        href={`/areas/${city.slug}`}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FAFAFA] hover:bg-[#F1F8E9] border border-[#E5E7EB] hover:border-[#8BC34A] text-xs font-bold text-[#161B22] transition-colors"
                      >
                        <span>{city.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
