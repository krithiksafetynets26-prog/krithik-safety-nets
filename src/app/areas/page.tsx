import { Metadata } from "next";
import Link from "next/link";
import { Home, MapPin, Globe, ArrowRight, Phone } from "lucide-react";
import { confirmedAreas } from "@/lib/data/areas";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";
import { generateBreadcrumbSchema } from "@/utils/schema";
import MapFrame from "@/components/ui/map-frame";
import TrackedLink from "@/components/shared/TrackedLink";

export const metadata: Metadata = {
  title: "Service Areas",
  description: `Safety net and SS316 invisible grill coverage from ${siteConfig.addressLine}. Call ${siteConfig.phoneDisplay} for doorstep measurement.`,
  alternates: {
    canonical: "/areas",
  },
  openGraph: {
    title: `Service Areas | ${siteConfig.name}`,
    description: `Confirmed coverage in ${siteConfig.city}, ${siteConfig.state}.`,
    url: buildAbsoluteUrl("/areas"),
    images: [
      {
        url: "/images/krithik-og-image.webp",
        width: 1200,
        height: 630,
        alt: `Service Areas - ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Service Areas | ${siteConfig.name}`,
    description: `Safety net and invisible grill visits across ${siteConfig.city}, ${siteConfig.state}.`,
    images: ["/images/krithik-og-image.webp"],
  },
};

export default function AreasPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Service Areas", item: "/areas" },
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#4B5563] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#161B22] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#161B22] font-bold">Service Areas</span>
        </nav>

        <div className="text-left max-w-3xl mb-12 flex flex-col gap-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-start">
            Based at {siteConfig.addressLine}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#161B22] tracking-tight leading-tight">
            Head Office &amp; AP Service Areas
          </h1>
          <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed">
            Based at {siteConfig.addressLine}, we visit residential apartments and houses across {siteConfig.state} for balcony safety nets, child and pet netting, pigeon nets, and SS316 invisible grills.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-[#E5E7EB]">
              <h2 className="text-lg font-extrabold text-[#161B22] mb-6 border-b border-[#E5E7EB] pb-3 flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#161B22]" />
                <span>Confirmed Cities in {siteConfig.state} ({confirmedAreas.length})</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {confirmedAreas.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/areas/${city.slug}`}
                    className={`group flex flex-col justify-between p-5 bg-[#FAFAFA] hover:bg-[#F1F8E9] border border-[#E5E7EB] hover:border-[#8BC34A] rounded-2xl transition-colors ${
                      city.tier === "office" ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#8BC34A] flex items-center justify-center shrink-0">
                          <MapPin className="w-4 h-4 text-[#161B22]" />
                        </div>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#161B22]">
                          {city.name} ({city.district} District) —{" "}
                          {city.tier === "office" ? "Head Office" : "Service Area"}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed mt-1">
                        {city.tagline}
                      </p>

                      {city.localities.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {city.localities.map((loc) => (
                            <span
                              key={loc}
                              className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E5E7EB] text-[#1F2933]"
                            >
                              {loc}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#E5E7EB] text-xs font-extrabold text-[#161B22]">
                      <span className="text-[#4B5563] font-semibold">Doorstep Site Measurement</span>
                      <span className="flex items-center gap-1">
                        <span>Explore {city.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] flex flex-col gap-4">
              <h2 className="text-base font-extrabold text-[#161B22]">
                Outside {siteConfig.city}? Ask Us About Your Town
              </h2>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                For apartments or houses in surrounding towns, call us directly to check team travel availability before scheduling.
              </p>
              <TrackedLink
                eventType="phone"
                trackingLocation="areas_hub_cta"
                href={siteConfig.telHref}
                className="inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full bg-[#8BC34A] text-[#161B22] font-extrabold text-xs hover:bg-[#7CB342] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </TrackedLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MapFrame areaName={siteConfig.addressLine} />
          </div>
        </div>
      </div>
    </div>
  );
}
