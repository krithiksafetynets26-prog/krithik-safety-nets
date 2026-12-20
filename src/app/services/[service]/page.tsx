import { notFound } from "next/navigation";
import Link from "next/link";
import { Home } from "lucide-react";
import { Metadata } from "next";
import { servicesList, getServiceBySlug } from "@/lib/data/services";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";
import { ServiceHero, ServiceStickyBar, ServiceTrustBar } from "@/components/sections/service-page/ServiceHero";
import { ServiceAbout, ServiceImages, ServiceBenefits, ServiceSpecs } from "@/components/sections/service-page/ServiceContent";
import { ServiceTimeline, ServiceWhyChoose, ServiceRelated, ServiceFAQs } from "@/components/sections/service-page/ServiceProcess";
import ContactForm from "@/components/forms/ContactForm";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/utils/schema";

interface PageProps {
  params: Promise<{ service: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const serviceDetail = getServiceBySlug(resolvedParams.service);

  if (!serviceDetail) {
    return {
      title: "Service Not Found",
    };
  }

  const longTitle = `${serviceDetail.name} in ${siteConfig.city} | ${siteConfig.shortName}`;
  const midTitle = `${serviceDetail.name} ${siteConfig.city} | Krithik`;
  const shortTitle = `${serviceDetail.name} | ${siteConfig.city}`;
  const pageTitle =
    longTitle.length < 60
      ? longTitle
      : midTitle.length < 60
        ? midTitle
        : shortTitle;
  const ogTitle = `${serviceDetail.name} in ${siteConfig.city} | ${siteConfig.shortName}`;
  const description = `${serviceDetail.shortSummary} Call ${siteConfig.phoneDisplay} for doorstep measurement in ${siteConfig.city}.`.slice(0, 158);

  return {
    title: { absolute: pageTitle },
    description,
    alternates: {
      canonical: `/services/${resolvedParams.service}`,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: buildAbsoluteUrl(`/services/${resolvedParams.service}`),
      images: [
        {
          url: serviceDetail.image,
          width: 1200,
          height: 630,
          alt: serviceDetail.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [serviceDetail.image],
    },
  };
}

export async function generateStaticParams() {
  return servicesList.map((service) => ({
    service: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const serviceDetail = getServiceBySlug(resolvedParams.service);

  if (!serviceDetail) {
    notFound();
  }

  const relatedServices = servicesList.filter(
    (s) => s.category === serviceDetail.category && s.slug !== serviceDetail.slug
  );

  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Services", item: "/services" },
    { name: serviceDetail.categoryName, item: `/services/${serviceDetail.category}` },
    { name: serviceDetail.name, item: `/services/${serviceDetail.slug}` },
  ];

  const serviceSchema = generateServiceSchema(
    serviceDetail.name,
    serviceDetail.categoryName,
    serviceDetail.shortSummary
  );

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <ServiceStickyBar name={serviceDetail.name} />

      <ServiceHero
        name={serviceDetail.name}
        categoryName={serviceDetail.categoryName}
        title={`${serviceDetail.name} in ${siteConfig.city}`}
        subtitle={serviceDetail.shortSummary}
        summary={serviceDetail.intro}
        image={serviceDetail.image}
        alt={serviceDetail.alt}
      />

      <ServiceTrustBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 bg-[#FFFFFF]">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#4B5563]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#161B22] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#161B22]">
            Services
          </Link>
          <span>/</span>
          <Link href={`/services/${serviceDetail.category}`} className="hover:text-[#161B22]">
            {serviceDetail.categoryName}
          </Link>
          <span>/</span>
          <span className="text-[#161B22] font-bold">{serviceDetail.name}</span>
        </nav>
      </div>

      <ServiceAbout
        name={serviceDetail.name}
        intro={serviceDetail.intro}
        idealFor={serviceDetail.idealFor}
        materialNotes={serviceDetail.materialNotes}
        benefits={serviceDetail.benefits}
      />

      <ServiceImages
        name={serviceDetail.name}
        image={serviceDetail.image}
        supportingImages={serviceDetail.supportingImages}
      />

      <ServiceBenefits benefits={serviceDetail.benefits} />

      <ServiceSpecs specsTable={serviceDetail.specsTable} />

      <ServiceTimeline />

      <ServiceWhyChoose />

      <ServiceRelated
        related={relatedServices}
        categoryName={serviceDetail.categoryName}
        currentServiceSlug={serviceDetail.slug}
      />

      <ServiceFAQs faqs={serviceDetail.faqs} serviceName={serviceDetail.name} />

      <ContactForm />
    </div>
  );
}
