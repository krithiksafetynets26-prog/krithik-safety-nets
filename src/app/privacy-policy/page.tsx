import { Metadata } from "next";
import Link from "next/link";
import { Home, ShieldCheck, Lock, Eye, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/schema";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} handles visitor contact details for site measurement inquiries in ${siteConfig.city}.`,
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.shortName}`,
    description: `Privacy Policy for ${siteConfig.name}.`,
    url: buildAbsoluteUrl("/privacy-policy"),
    images: [
      {
        url: "/images/krithik-og-image.webp",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Privacy Policy`,
      },
    ],
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Privacy Policy", item: "/privacy-policy" },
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
          <span className="text-[#161B22] font-bold">Privacy Policy</span>
        </nav>

        <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-12 border border-[#E5E7EB]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-bold rounded-full mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>Visitor Privacy</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xs sm:text-sm text-[#4B5563] mt-1">
                {siteConfig.name} &bull; {siteConfig.addressLine}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-2xl mb-10">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#161B22]">No Third-Party Resale</h4>
                <p className="text-xs text-[#4B5563] mt-0.5">Inquiry details are never sold or passed to external brokers.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#161B22]">Purpose-Limited</h4>
                <p className="text-xs text-[#4B5563] mt-0.5">Contact details are used solely to arrange visits and quotes.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Eye className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#161B22]">Deletion on Request</h4>
                <p className="text-xs text-[#4B5563] mt-0.5">Email or call anytime to request removal of your inquiry details.</p>
              </div>
            </div>
          </div>

          <div className="space-y-8 text-[#1F2933] text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-extrabold text-[#161B22] mb-2">1. Overview</h2>
              <p>
                {siteConfig.name} collects only the details visitors voluntarily share when requesting a site inspection, quotation, or callback for safety nets or invisible grills.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-extrabold text-[#161B22] mb-2">2. Details Collected</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[#4B5563]">
                <li>Your name and Indian mobile number for phone or WhatsApp coordination.</li>
                <li>Your apartment locality or street area to schedule an on-site visit.</li>
                <li>Your chosen installation type and optional balcony or window notes.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-extrabold text-[#161B22] mb-2">3. How Details Are Used</h2>
              <p className="text-[#4B5563]">
                Submitted details are used strictly to confirm visit availability, take measurements, issue written quotations, and answer customer questions. We do not rent, trade, or sell visitor information.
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
