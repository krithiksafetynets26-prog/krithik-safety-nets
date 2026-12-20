import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Eye, Home } from "lucide-react";
import type { Metadata } from "next";
import { getServicesByCategory } from "@/lib/data/services";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";
import { generateBreadcrumbSchema } from "@/utils/schema";

export const metadata: Metadata = {
  title: `Invisible Grills ${siteConfig.city}`,
  description: `SS316 nylon-coated stainless steel invisible grills for balconies and windows in ${siteConfig.city}, ${siteConfig.state}. Call ${siteConfig.phoneDisplay}.`,
  alternates: {
    canonical: "/services/invisible-grills",
  },
  openGraph: {
    title: `Invisible Grills ${siteConfig.city} | ${siteConfig.shortName}`,
    description: `Balcony and window SS316 invisible grills in ${siteConfig.city}, ${siteConfig.state}.`,
    url: buildAbsoluteUrl("/services/invisible-grills"),
    images: [
      {
        url: "/images/krithik-og-image.webp",
        width: 1200,
        height: 630,
        alt: `Invisible Grills - ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Invisible Grills ${siteConfig.city} | ${siteConfig.shortName}`,
    description: `SS316 invisible grills for balconies and windows in ${siteConfig.city}.`,
    images: ["/images/krithik-og-image.webp"],
  },
};

export default function InvisibleGrillsCategoryPage() {
  const categoryServices = getServicesByCategory("invisible-grills");
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Services", item: "/services" },
    { name: "Invisible Grills", item: "/services/invisible-grills" },
  ]);

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#4B5563] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#161B22] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#161B22]">
            Services
          </Link>
          <span>/</span>
          <span className="text-[#161B22] font-bold">Invisible Grills</span>
        </nav>

        <div className="text-left max-w-3xl mb-14 flex flex-col gap-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-start">
            Invisible Grill Division
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#161B22] tracking-tight leading-tight">
            Invisible Grills ({categoryServices.length} Services)
          </h1>
          <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed">
            Slim nylon-coated SS316 marine-grade stainless steel cable grills mounted inside powder-coated aluminium channels for bright, unobstructed apartments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryServices.map((service) => (
            <div
              key={service.slug}
              className="card-krithik overflow-hidden group flex flex-col h-full"
            >
              <div className="w-full bg-[#FAFAFA] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  width={1200}
                  height={800}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-lg font-extrabold text-[#161B22] mb-2">
                  {service.name}
                </h2>
                <p className="text-[#4B5563] text-xs sm:text-sm leading-relaxed mb-5 flex-grow">
                  {service.shortSummary}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-[#4B5563]">
                    <Eye className="w-4 h-4 text-[#161B22]" />
                    <span>SS316 Marine Grade</span>
                  </span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#161B22]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
