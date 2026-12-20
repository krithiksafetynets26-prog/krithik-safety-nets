import { Metadata } from "next";
import Link from "next/link";
import { Home, MapPin, Phone, Mail, Clock } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import MapFrame from "@/components/ui/map-frame";
import ContactForm from "@/components/forms/ContactForm";
import TrackedLink from "@/components/shared/TrackedLink";
import { buildAbsoluteUrl, siteConfig, getWhatsAppUrl } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Schedule an on-site balcony or window measurement at ${siteConfig.addressLine}. Call or WhatsApp ${siteConfig.phoneDisplay}.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact Us | ${siteConfig.name}`,
    description: `Reach ${siteConfig.name} in ${siteConfig.city} at ${siteConfig.phoneDisplay}.`,
    url: buildAbsoluteUrl("/contact"),
    images: [
      {
        url: "/images/krithik-og-image.webp",
        width: 1200,
        height: 630,
        alt: `Contact ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Us | ${siteConfig.name}`,
    description: `Book an on-site measurement in ${siteConfig.city} on ${siteConfig.phoneDisplay}.`,
    images: ["/images/krithik-og-image.webp"],
  },
};

export default function ContactPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Contact", item: "/contact" },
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
          <span className="text-[#161B22] font-bold">Contact</span>
        </nav>

        <div className="text-left max-w-3xl mb-14 flex flex-col gap-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-start">
            Direct Contact
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#161B22] tracking-tight leading-tight">
            Reach {siteConfig.name}
          </h1>
          <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed">
            Call, message on WhatsApp, or submit your locality below to book an on-site balcony or window measurement in {siteConfig.city}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 items-start">
          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] flex flex-col gap-6 text-left">
            <h2 className="text-lg font-extrabold text-[#161B22] border-b border-[#E5E7EB] pb-3">
              Business Details
            </h2>

            <div className="flex flex-col gap-5">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] uppercase font-bold text-[#4B5563]">Locality</span>
                  <span className="text-sm font-bold text-[#161B22] mt-0.5">
                    {siteConfig.addressLine}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] uppercase font-bold text-[#4B5563]">Phone &amp; WhatsApp</span>
                  <TrackedLink
                    eventType="phone"
                    trackingLocation="contact_page_card"
                    href={siteConfig.telHref}
                    className="text-sm font-extrabold text-[#161B22] hover:underline"
                  >
                    {siteConfig.phoneDisplay}
                  </TrackedLink>
                  <TrackedLink
                    eventType="whatsapp"
                    trackingLocation="contact_page_card"
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-[#25D366] text-[#161B22] text-xs font-extrabold self-start hover:bg-[#20bd5a] transition-colors"
                  >
                    Chat on WhatsApp
                  </TrackedLink>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] uppercase font-bold text-[#4B5563]">Email</span>
                  <a
                    href={siteConfig.emailHref}
                    className="text-sm font-bold text-[#161B22] hover:underline break-all"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              {siteConfig.hours && (
                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] uppercase font-bold text-[#4B5563]">Hours</span>
                    <span className="text-sm font-bold text-[#161B22]">{siteConfig.hours}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <MapFrame areaName={siteConfig.addressLine} />
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
