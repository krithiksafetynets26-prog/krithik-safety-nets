import { Metadata } from "next";
import Link from "next/link";
import { Home, Shield, Ruler, Hammer, MapPin, Phone, Award } from "lucide-react";
import { generateBreadcrumbSchema, generateOrganizationSchema } from "@/utils/schema";
import ContactForm from "@/components/forms/ContactForm";
import TrackedLink from "@/components/shared/TrackedLink";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";
import { claimsConfig } from "@/lib/data/claims";
import { servicesList } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "About Us",
  description: `Visit-first barrier fitting from ${siteConfig.addressLine}: HDPE balcony netting, SS316 invisible cables, ceiling drying racks & turf cages.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us | ${siteConfig.name}`,
    description: `${siteConfig.name} — operating from ${siteConfig.addressLine}.`,
    url: buildAbsoluteUrl("/about"),
    images: [
      {
        url: "/images/krithik-og-image.webp",
        width: 1200,
        height: 630,
        alt: `About ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About Us | ${siteConfig.name}`,
    description: `Protective barrier netting, stainless cable grills & drying racks in ${siteConfig.city}.`,
    images: ["/images/krithik-og-image.webp"],
  },
};

export default function AboutPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "About Us", item: "/about" },
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOrganizationSchema()) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#4B5563] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#161B22] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#161B22] font-bold">About</span>
        </nav>

        <div className="text-left max-w-3xl mb-14 flex flex-col gap-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-start">
            About {siteConfig.shortName}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#161B22] tracking-tight leading-tight">
            {siteConfig.name}
          </h1>
          <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed">
            Serving homeowners from {siteConfig.addressLine}, we measure and rig durable HDPE barrier meshes, marine stainless wire grills, ceiling pulley laundry racks, avian spikes, and multi-sport turf cages across Andhra Pradesh.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-start">
          <div className="lg:col-span-8 flex flex-col gap-8 text-left">
            <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-10 border border-[#E5E7EB] flex flex-col gap-5">
              <h2 className="text-xl font-extrabold text-[#161B22] border-b border-[#E5E7EB] pb-3 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#161B22] shrink-0" />
                <span>Measurement-Led Home Protection</span>
              </h2>
              <p className="text-[#1F2933] text-sm sm:text-base leading-relaxed">
                Apartments and independent residences across {siteConfig.locality}, MG Road, Kanuru, Poranki, Gunadala, Bhavanipuram, and nearby stretches stay cooler with open sit-outs, yet open parapets and wash utilities demand practical safeguards for kids, household animals, and roosting birds.
              </p>
              <p className="text-[#1F2933] text-sm sm:text-base leading-relaxed">
                Instead of quoting rough guesses by phone, our crew checks each span personally at your residence, hands you UV-treated monofilament netting and jacketed marine-wire samples to feel, and writes out exact measurements before any anchor goes into concrete.
              </p>
              {(claimsConfig.yearsExperience || claimsConfig.warrantyYears) && (
                <p className="text-[#1F2933] text-sm sm:text-base leading-relaxed">
                  Drawing on {claimsConfig.yearsExperience ?? "seasoned"} on-site craft across coastal and central Andhra cities, every completed enclosure carries a {claimsConfig.warrantyYears ?? 10}-year workmanship and material-longevity warranty.
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E5E7EB] flex flex-col gap-3">
                <div className="p-3 bg-[#F1F8E9] rounded-xl text-[#161B22] self-start">
                  <Ruler className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-[#161B22]">Physical Sample Check</h3>
                <p className="text-[#4B5563] text-xs leading-relaxed">
                  Examine twine diameter, knot stiffness, and anodized track sections in hand prior to work.
                </p>
              </div>

              <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E5E7EB] flex flex-col gap-3">
                <div className="p-3 bg-[#F1F8E9] rounded-xl text-[#161B22] self-start">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-[#161B22]">Complete Lineup</h3>
                <p className="text-[#4B5563] text-xs leading-relaxed">
                  {servicesList.length} residential and recreational barrier systems covering nets, wire grills, drying rods, and turf cages.
                </p>
              </div>

              <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E5E7EB] flex flex-col gap-3">
                <div className="p-3 bg-[#F1F8E9] rounded-xl text-[#161B22] self-start">
                  <Hammer className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-[#161B22]">Spotless Handover</h3>
                <p className="text-[#4B5563] text-xs leading-relaxed">
                  Fasteners and perimeter tensions are verified cleanly with masonry dust swept away afterward.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#161B22] text-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-[#2D333B] flex flex-col gap-6">
            <h3 className="text-base font-extrabold text-[#FFFFFF] border-b border-[#2D333B] pb-3">
              Head Office Details
            </h3>

            <div className="flex flex-col gap-5 text-left">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8BC34A] shrink-0 mt-1" />
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] uppercase font-bold text-[#E5E7EB]">Head Office</span>
                  <span className="text-xs sm:text-sm font-bold text-[#FFFFFF]">{siteConfig.addressLine}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#8BC34A] shrink-0 mt-1" />
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] uppercase font-bold text-[#E5E7EB]">Direct Line</span>
                  <TrackedLink
                    eventType="phone"
                    trackingLocation="about_sidebar"
                    href={siteConfig.telHref}
                    className="text-xs sm:text-sm font-bold text-[#8BC34A] hover:underline"
                  >
                    {siteConfig.phoneDisplay}
                  </TrackedLink>
                </div>
              </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[11px] uppercase font-bold text-[#E5E7EB]">Email</span>
                  <a href={siteConfig.emailHref} className="text-xs font-semibold text-[#FFFFFF] hover:text-[#8BC34A] break-all">
                    {siteConfig.email}
                  </a>
                </div>

              {(claimsConfig.yearsExperience || claimsConfig.warrantyYears) && (
                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-[#8BC34A] shrink-0 mt-1" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] uppercase font-bold text-[#E5E7EB]">Experience &amp; Warranty</span>
                    <span className="text-xs sm:text-sm font-bold text-[#FFFFFF]">
                      {[
                        claimsConfig.yearsExperience ? `${claimsConfig.yearsExperience} Experience` : null,
                        claimsConfig.warrantyYears ? `${claimsConfig.warrantyYears} Years Warranty` : null,
                      ]
                        .filter(Boolean)
                        .join(" • ")}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#2D333B] flex flex-wrap gap-2">
              <Link
                href="/services"
                className="px-4 py-2 rounded-full bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold text-xs transition-colors"
              >
                Explore Services
              </Link>
              <Link
                href="/areas/vijayawada"
                className="px-4 py-2 rounded-full bg-[#1F2933] hover:bg-[#2D333B] text-[#FFFFFF] font-bold text-xs transition-colors"
              >
                {siteConfig.city} Coverage
              </Link>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
