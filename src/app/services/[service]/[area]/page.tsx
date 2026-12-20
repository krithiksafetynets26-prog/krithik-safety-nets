import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import {
  Home,
  MapPin,
  ShieldCheck,
  Phone,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { servicesList, getServiceBySlug } from "@/lib/data/services";
import { allAreas, getAreaBySlug } from "@/lib/data/areas";
import { buildAbsoluteUrl, siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import {
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateLocalBusinessSchema,
  generateFAQPageSchema,
} from "@/utils/schema";
import QuickLeadForm from "@/components/forms/QuickLeadForm";
import TrackedLink from "@/components/shared/TrackedLink";

interface PageProps {
  params: Promise<{ service: string; area: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service, area } = await params;
  const serviceDetail = getServiceBySlug(service);
  const areaDetail = getAreaBySlug(area);

  if (!serviceDetail || !areaDetail) {
    return {
      title: "Location Not Found",
      robots: { index: false, follow: false },
    };
  }

  if (!areaDetail.indexable || !areaDetail.serviceConfirmed) {
    return {
      title: { absolute: `${serviceDetail.name} Inquiry - ${areaDetail.name}` },
      description: `Confirm ${serviceDetail.name} scheduling in ${areaDetail.name} by calling ${siteConfig.phoneDisplay}.`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const brandedTitle = `${serviceDetail.name} in ${areaDetail.name} | Krithik`;
  const shortTitle = `${serviceDetail.name} in ${areaDetail.name}`;
  const compactTitle = `${serviceDetail.name} - ${areaDetail.name}`;
  const title =
    brandedTitle.length < 60
      ? brandedTitle
      : shortTitle.length < 60
        ? shortTitle
        : compactTitle.length < 60
          ? compactTitle
          : `${serviceDetail.name} ${areaDetail.name}`.slice(0, 59);
  const description = `${serviceDetail.shortSummary} Doorstep measurement across ${areaDetail.name}. Call ${siteConfig.phoneDisplay}.`.slice(0, 158);

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/services/${service}/${area}`,
    },
    openGraph: {
      title,
      description,
      url: buildAbsoluteUrl(`/services/${service}/${area}`),
      images: [
        {
          url: serviceDetail.image || "/images/krithik-og-image.webp",
          width: 1200,
          height: 630,
          alt: `${serviceDetail.name} in ${areaDetail.name} - ${siteConfig.name}`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [serviceDetail.image || "/images/krithik-og-image.webp"],
    },
  };
}

export async function generateStaticParams() {
  const params: { service: string; area: string }[] = [];

  for (const service of servicesList) {
    for (const area of allAreas) {
      params.push({ service: service.slug, area: area.slug });
    }
  }

  return params;
}

export default async function ServiceLocationPage({ params }: PageProps) {
  const { service, area } = await params;
  const serviceDetail = getServiceBySlug(service);
  const areaDetail = getAreaBySlug(area);

  if (!serviceDetail || !areaDetail) {
    notFound();
  }

  if (!areaDetail.serviceConfirmed) {
    return (
      <div className="bg-[#FAFAFA] min-h-screen py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#E5E7EB] flex flex-col gap-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full self-start">
              Scheduling Confirmation
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#161B22]">
              {serviceDetail.name} — {areaDetail.name}
            </h1>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              {siteConfig.name} is based at {siteConfig.addressLine}. Please call directly to verify whether a crew can visit {areaDetail.name} ({areaDetail.district} District) for your project.
            </p>
            <div className="flex flex-wrap gap-3">
              <TrackedLink
                eventType="phone"
                trackingLocation={`service_area_unconfirmed_${serviceDetail.slug}_${areaDetail.slug}`}
                href={siteConfig.telHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8BC34A] text-[#161B22] font-extrabold text-sm hover:bg-[#7CB342] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </TrackedLink>
              <Link
                href={`/services/${serviceDetail.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#161B22] text-[#FFFFFF] font-bold text-sm hover:bg-[#1F2933] transition-colors"
              >
                <span>View {serviceDetail.name}</span>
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
    { name: "Services", item: "/services" },
    { name: serviceDetail.categoryName, item: `/services/${serviceDetail.category}` },
    { name: serviceDetail.name, item: `/services/${serviceDetail.slug}` },
    { name: areaDetail.name, item: `/services/${serviceDetail.slug}/${areaDetail.slug}` },
  ];

  const localitiesPhrase =
    areaDetail.localities.length > 0
      ? ` (covering ${areaDetail.localities.slice(0, 5).join(", ")})`
      : "";

  const localFAQs = [
    {
      question: `How does ${siteConfig.shortName} arrange ${serviceDetail.name} measurements in ${areaDetail.name}?`,
      answer: `Our team visits apartments and houses across ${areaDetail.name}${localitiesPhrase}, checks opening dimensions with tape, shows material samples, and shares a written quote.`,
    },
    ...serviceDetail.faqs,
  ];

  const whatsappUrl = getWhatsAppUrl(
    `Hello ${siteConfig.name}, I would like a measurement visit for ${serviceDetail.name} in ${areaDetail.name}.`
  );

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema(
              `${serviceDetail.name} in ${areaDetail.name}`,
              serviceDetail.categoryName,
              serviceDetail.shortSummary,
              areaDetail.name
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateLocalBusinessSchema(areaDetail.name)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQPageSchema(localFAQs)) }}
      />

      <section className="relative bg-[#161B22] text-[#FFFFFF] py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <Image
            src={serviceDetail.image}
            alt={serviceDetail.alt}
            width={1200}
            height={800}
            preload
            fetchPriority="high"
            sizes="100vw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#161B22] via-[#161B22]/90 to-[#161B22]/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E5E7EB] mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#8BC34A] flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <span>/</span>
            <Link href={`/services/${serviceDetail.slug}`} className="hover:text-[#8BC34A]">
              {serviceDetail.name}
            </Link>
            <span>/</span>
            <span className="text-[#8BC34A] font-bold">{areaDetail.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#8BC34A] px-3.5 py-1.5 rounded-full self-start">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {areaDetail.name}, {siteConfig.state}
                </span>
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                {serviceDetail.name} in {areaDetail.name}
              </h1>

              <p className="text-[#E5E7EB] text-sm sm:text-base leading-relaxed">
                {serviceDetail.intro}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <TrackedLink
                  eventType="phone"
                  trackingLocation={`service_area_hero_${serviceDetail.slug}_${areaDetail.slug}`}
                  href={siteConfig.telHref}
                  className="inline-flex items-center gap-2 bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold px-6 py-3.5 rounded-full text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </TrackedLink>
                <TrackedLink
                  eventType="whatsapp"
                  trackingLocation={`service_area_hero_${serviceDetail.slug}_${areaDetail.slug}`}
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

            <div className="lg:col-span-5">
              <QuickLeadForm
                serviceName={serviceDetail.name}
                serviceSlug={serviceDetail.slug}
                cityName={areaDetail.name}
                citySlug={areaDetail.slug}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl p-8 border border-[#E5E7EB] space-y-6">
            <h2 className="text-2xl font-extrabold text-[#161B22]">
              Apartment Fit &amp; Local Notes for {areaDetail.name}
            </h2>
            <p className="text-sm text-[#1F2933] leading-relaxed">
              {areaDetail.housingNotes}
            </p>
            <div>
              <h3 className="text-sm font-bold text-[#161B22] mb-3">Key Advantages</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {serviceDetail.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#1F2933] font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-[#161B22] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-8 border border-[#E5E7EB] space-y-5">
            <h3 className="text-lg font-extrabold text-[#161B22] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#161B22]" />
              <span>Localities Covered in {areaDetail.name}</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {areaDetail.localities.map((loc) => (
                <span
                  key={loc}
                  className="text-xs font-semibold px-3 py-1.5 bg-[#F1F8E9] border border-[#8BC34A]/50 rounded-lg text-[#161B22]"
                >
                  {loc}
                </span>
              ))}
            </div>
            <div className="pt-4 border-t border-[#E5E7EB]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#4B5563] mb-3">
                Specifications
              </h4>
              <div className="space-y-2">
                {serviceDetail.specsTable.map((spec) => (
                  <div key={spec.label} className="text-xs flex justify-between gap-4 border-b border-[#E5E7EB] pb-2">
                    <span className="font-bold text-[#4B5563]">{spec.label}</span>
                    <span className="text-[#161B22] font-semibold text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#FFFFFF] rounded-3xl p-8 border border-[#E5E7EB] space-y-6">
          <h2 className="text-2xl font-extrabold text-[#161B22] flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#161B22]" />
            <span>
              FAQs — {serviceDetail.name} in {areaDetail.name}
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {localFAQs.map((faq, idx) => (
              <div key={idx} className="bg-[#FAFAFA] p-5 rounded-2xl border border-[#E5E7EB]">
                <h3 className="text-sm font-bold text-[#161B22] mb-2">{faq.question}</h3>
                <p className="text-xs text-[#4B5563] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
