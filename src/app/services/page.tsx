import Link from "next/link";
import Image from "next/image";
import { Shield, Eye, ArrowRight, Home, Layers, Trophy } from "lucide-react";
import { Metadata } from "next";
import { servicesList, getServicesByCategory, ServiceCategory } from "@/lib/data/services";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";
import { generateBreadcrumbSchema } from "@/utils/schema";

export const metadata: Metadata = {
  title: "Services",
  description: `Balcony, child, pet & pigeon safety nets plus SS316 invisible grills installed in ${siteConfig.city}, ${siteConfig.state}.`,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Services | ${siteConfig.shortName}`,
    description: `Safety nets, SS316 invisible grills, ceiling cloth hangers, bird spikes, and sports turf netting in ${siteConfig.city}.`,
    url: buildAbsoluteUrl("/services"),
    images: [
      {
        url: "/images/krithik-og-image.webp",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Services`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Services | ${siteConfig.shortName}`,
    description: `Safety nets and SS316 invisible grills in ${siteConfig.city}, ${siteConfig.state}.`,
    images: ["/images/krithik-og-image.webp"],
  },
};

export default function ServicesPage() {
  const safetyNets = getServicesByCategory("safety-nets");
  const invisibleGrills = getServicesByCategory("invisible-grills");
  const clothHangers = getServicesByCategory("cloth-hangers");
  const sportsNets = getServicesByCategory("sports-nets");

  const categories: {
    id: ServiceCategory;
    name: string;
    icon: React.ReactNode;
    description: string;
    items: typeof servicesList;
  }[] = [
    {
      id: "safety-nets",
      name: `Safety Nets (${safetyNets.length} Services)`,
      icon: <Shield className="w-5 h-5 text-[#161B22]" />,
      description:
        "UV-stabilized HDPE safety netting and ledge bird spikes custom anchored for balconies, children, pets, open ducts, and building facades.",
      items: safetyNets,
    },
    {
      id: "invisible-grills",
      name: `Invisible Grills (${invisibleGrills.length} Services)`,
      icon: <Eye className="w-5 h-5 text-[#161B22]" />,
      description:
        "Nylon-coated SS316 stainless steel cable grills mounted inside aluminium channels for apartment balconies, sliding windows, and staircases.",
      items: invisibleGrills,
    },
    {
      id: "cloth-hangers",
      name: `Cloth Hangers (${clothHangers.length} Services)`,
      icon: <Layers className="w-5 h-5 text-[#161B22]" />,
      description:
        "Pulley-operated overhead stainless steel drying rods fitted onto apartment balcony ceilings so floor space stays open.",
      items: clothHangers,
    },
    {
      id: "sports-nets",
      name: `Sports & Cricket Nets (${sportsNets.length} Services)`,
      icon: <Trophy className="w-5 h-5 text-[#161B22]" />,
      description:
        "Heavy knotted HDPE boundary and overhead netting built for cricket practice lanes, coaching academies, and box turf arenas.",
      items: sportsNets,
    },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Services", item: "/services" },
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
          <span className="text-[#161B22] font-bold">Services</span>
        </nav>

        <div className="text-left max-w-3xl mb-14 flex flex-col gap-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-start">
            Complete Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#161B22] tracking-tight leading-tight">
            Safety Net &amp; Invisible Grill Services
          </h1>
          <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed">
            {siteConfig.name} focuses on {servicesList.length} core installations in {siteConfig.city}, {siteConfig.state}—each starting with an on-site balcony or window measurement.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          {categories.map((cat) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-28">
              <div className="border-b border-[#E5E7EB] pb-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#161B22] flex items-center gap-3">
                    <span className="p-2 rounded-xl bg-[#8BC34A] text-[#161B22]">{cat.icon}</span>
                    <span>{cat.name}</span>
                  </h2>
                  <p className="text-[#4B5563] text-sm mt-2">{cat.description}</p>
                </div>
                <Link
                  href={`/services/${cat.id}`}
                  className="text-xs font-extrabold text-[#161B22] bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#8BC34A] px-4 py-2 rounded-full flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
                >
                  <span>Division Overview</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {cat.items.map((service) => (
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
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-lg font-extrabold text-[#161B22] mb-2">
                        {service.name}
                      </h3>
                      <p className="text-[#4B5563] text-xs sm:text-sm leading-relaxed mb-5 flex-grow">
                        {service.shortSummary}
                      </p>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#161B22] pt-4 border-t border-[#E5E7EB]"
                      >
                        <span>View Specifications</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
