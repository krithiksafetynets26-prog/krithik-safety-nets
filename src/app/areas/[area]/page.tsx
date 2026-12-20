import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import {
  Home,
  MapPin,
  Shield,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { allAreas, getAreaBySlug } from "@/lib/data/areas";
import { servicesList } from "@/lib/data/services";
import { buildAbsoluteUrl, siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import {
  generateBreadcrumbSchema,
  generateLocalBusinessSchema,
  generateFAQPageSchema,
} from "@/utils/schema";
import MapFrame from "@/components/ui/map-frame";
import ContactForm from "@/components/forms/ContactForm";
import TrackedLink from "@/components/shared/TrackedLink";

interface PageProps {
  params: Promise<{ area: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const areaDetail = getAreaBySlug(resolvedParams.area);

  if (!areaDetail) {
    return {
      title: "Area Not Found",
      robots: { index: false, follow: false },
    };
  }

  if (!areaDetail.indexable || !areaDetail.serviceConfirmed) {
    return {
      title: { absolute: `${areaDetail.name} Inquiry | ${siteConfig.shortName}` },
      description: `Confirm safety net and invisible grill availability in ${areaDetail.name} by calling ${siteConfig.phoneDisplay}.`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `Safety Nets & Invisible Grills in ${areaDetail.name}`;
  const description = `Balcony, child, pet & pigeon safety nets plus SS316 invisible grills in ${areaDetail.name}, ${siteConfig.state}. Call ${siteConfig.phoneDisplay}.`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/areas/${resolvedParams.area}`,
    },
    openGraph: {
      title,
      description,
      url: buildAbsoluteUrl(`/areas/${resolvedParams.area}`),
      images: [
        {
          url: "/images/krithik-og-image.webp",
          width: 1200,
          height: 630,
          alt: `Safety Nets & Invisible Grills in ${areaDetail.name} - ${siteConfig.name}`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/krithik-og-image.webp"],
    },
  };
}

export async function generateStaticParams() {
  return allAreas.map((area) => ({
    area: area.slug,
  }));
}

export default async function AreaDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const areaDetail = getAreaBySlug(resolvedParams.area);

  if (!areaDetail) {
    notFound();
  }

  if (!areaDetail.serviceConfirmed) {
    return (
      <div className="bg-[#FAFAFA] min-h-screen py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#E5E7EB] flex flex-col gap-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full self-start">
              Availability Check
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#161B22]">
              {areaDetail.name} ({areaDetail.district} District)
            </h1>
            <p className="text-sm sm:text-base text-[#1F2933] leading-relaxed">
              {areaDetail.intro}
            </p>
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
              {areaDetail.housingNotes}
            </p>
            <div className="flex flex-wrap gap-3">
              <TrackedLink
                eventType="phone"
                trackingLocation={`area_unconfirmed_${areaDetail.slug}`}
                href={siteConfig.telHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8BC34A] text-[#161B22] font-extrabold text-sm hover:bg-[#7CB342] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </TrackedLink>
              <Link
                href="/areas/vijayawada"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#161B22] text-[#FFFFFF] font-bold text-sm hover:bg-[#1F2933] transition-colors"
              >
                <span>View {siteConfig.city} Coverage</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Service Areas", item: "/areas" },
    { name: areaDetail.name, item: `/areas/${areaDetail.slug}` },
  ];

  const whatsappUrl = getWhatsAppUrl(
    `Hello ${siteConfig.name}, I would like to book an on-site measurement in ${areaDetail.name}.`
  );

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateLocalBusinessSchema(areaDetail.name)) }}
      />
      {areaDetail.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQPageSchema(areaDetail.faqs)) }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#4B5563]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#161B22] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/areas" className="hover:text-[#161B22]">
            Service Areas
          </Link>
          <span>/</span>
          <span className="text-[#161B22] font-bold">{areaDetail.name}</span>
        </nav>

        <div className="bg-[#161B22] text-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#2D333B] shadow-xl">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#8BC34A] px-3.5 py-1.5 rounded-full self-start">
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {areaDetail.tier === "office"
                  ? `Head Office — ${areaDetail.name}, ${siteConfig.state}`
                  : `Service Area — Dispatched from ${siteConfig.city}`}
              </span>
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Safety Nets &amp; Invisible Grills in {areaDetail.name}
            </h1>

            <p className="text-[#E5E7EB] text-sm sm:text-base leading-relaxed">
              {areaDetail.tagline}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <TrackedLink
                eventType="phone"
                trackingLocation={`area_hero_${areaDetail.slug}`}
                href={siteConfig.telHref}
                className="inline-flex items-center gap-2 bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold px-6 py-3.5 rounded-full text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </TrackedLink>
              <TrackedLink
                eventType="whatsapp"
                trackingLocation={`area_hero_${areaDetail.slug}`}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#161B22] font-extrabold px-6 py-3.5 rounded-full text-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </TrackedLink>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl p-8 border border-[#E5E7EB] space-y-6">
            <h2 className="text-2xl font-extrabold text-[#161B22] flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#161B22]" />
              <span>Local Service Notes — {areaDetail.name}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#1F2933] leading-relaxed">{areaDetail.intro}</p>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">{areaDetail.housingNotes}</p>

            {areaDetail.localities.length > 0 && (
              <div className="pt-4 border-t border-[#E5E7EB]">
                <h3 className="text-sm font-extrabold text-[#161B22] mb-3">
                  {areaDetail.name} Localities We Visit
                </h3>
                <div className="flex flex-wrap gap-2">
                  {areaDetail.localities.map((loc) => (
                    <span
                      key={loc}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/50 text-[#161B22]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#161B22]" />
                      <span>{loc}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <MapFrame areaName={`${areaDetail.name}, ${siteConfig.state}`} />

            <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#E5E7EB] space-y-4">
              <h3 className="text-base font-extrabold text-[#161B22]">
                Services Available in {areaDetail.name}
              </h3>
              <div className="space-y-2.5">
                {servicesList.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}/${areaDetail.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#FAFAFA] hover:bg-[#F1F8E9] border border-[#E5E7EB] text-xs font-bold text-[#161B22] transition-colors group"
                  >
                    <span>
                      {service.name} in {areaDetail.name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#161B22] group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {areaDetail.faqs.length > 0 && (
          <div className="bg-[#FFFFFF] rounded-3xl p-8 border border-[#E5E7EB] space-y-6">
            <h2 className="text-2xl font-extrabold text-[#161B22] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#161B22]" />
              <span>Frequently Asked Questions — {areaDetail.name}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {areaDetail.faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#FAFAFA] p-5 rounded-2xl border border-[#E5E7EB]">
                  <h3 className="text-sm font-bold text-[#161B22] mb-2">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <ContactForm />
      </div>
    </div>
  );
}
