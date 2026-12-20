import { Metadata } from "next";
import Link from "next/link";
import { Home, Award, HeartHandshake, CheckCircle2, FileCheck, Phone, Mail, MapPin } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Service terms, measurement-first quotations, RWA responsibility, and humane netting principles for ${siteConfig.name}.`,
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    title: `Terms & Conditions | ${siteConfig.shortName}`,
    description: `Terms of service for ${siteConfig.name}.`,
    url: buildAbsoluteUrl("/terms-and-conditions"),
    images: [
      {
        url: "/images/krithik-og-image.webp",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Terms & Conditions`,
      },
    ],
  },
};

export default function TermsAndConditionsPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Terms & Conditions", item: "/terms-and-conditions" },
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#4B5563] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#161B22] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#161B22] font-bold">Terms &amp; Conditions</span>
        </nav>

        <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-12 border border-[#E5E7EB]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-bold rounded-full mb-3">
                <Award className="w-4 h-4" />
                <span>Service Guidelines</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
                Terms &amp; Conditions
              </h1>
              <p className="text-xs sm:text-sm text-[#4B5563] mt-1">
                {siteConfig.name} &bull; {siteConfig.addressLine}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-2xl mb-10">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#161B22]">Measurement First</h4>
                <p className="text-xs text-[#4B5563] mt-0.5">Exact balcony and window sizes checked on site prior to quoting.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#161B22]">Humane Exclusion</h4>
                <p className="text-xs text-[#4B5563] mt-0.5">Physical netting barriers block pigeon roosting without trapping birds.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileCheck className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#161B22]">Written Scope</h4>
                <p className="text-xs text-[#4B5563] mt-0.5">Materials, dimensions, and pricing confirmed before drilling starts.</p>
              </div>
            </div>
          </div>

          <div className="space-y-8 text-[#1F2933] text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-extrabold text-[#161B22] mb-2">1. Website &amp; Inquiry Scope</h2>
              <p>
                Submitting a contact form or scheduling a site visit with {siteConfig.name} creates an inquiry for measurement and quotation, without binding obligation until scope and pricing are confirmed on site.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-extrabold text-[#161B22] mb-2">2. On-Site Measurement &amp; Pricing</h2>
              <p className="text-[#4B5563]">
                Final pricing depends on measured square footage or span length, mounting surface conditions, and chosen net or SS316 cable material confirmed in writing during your doorstep survey.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-extrabold text-[#161B22] mb-2">3. Society / RWA Permissions</h2>
              <p className="text-[#4B5563]">
                Homeowners and tenants are responsible for confirming any apartment association rules covering exterior netting colors or invisible grill track alignment prior to installation.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-extrabold text-[#161B22] mb-3">4. Contact</h2>
              <div className="bg-[#FAFAFA] rounded-2xl p-5 border border-[#E5E7EB] flex flex-col gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#161B22] shrink-0" />
                  <span>{siteConfig.addressLine}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#161B22] shrink-0" />
                  <a href={siteConfig.telHref} className="font-bold text-[#161B22] hover:underline">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#161B22] shrink-0" />
                  <a href={siteConfig.emailHref} className="font-bold text-[#161B22] hover:underline">
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
