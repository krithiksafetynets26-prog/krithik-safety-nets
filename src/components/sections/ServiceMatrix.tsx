import Image from "next/image";
import Link from "next/link";
import { Shield, Eye, ArrowRight } from "lucide-react";
import { getServicesByCategory } from "@/lib/data/services";

export default function ServiceMatrix() {
  const safetyNets = getServicesByCategory("safety-nets");
  const invisibleGrills = getServicesByCategory("invisible-grills");

  const divisions = [
    {
      id: "safety-nets",
      title: "Safety Nets",
      subtitle:
        "UV-stabilized HDPE netting custom-anchored for balconies, toddlers, indoor pets, and humane bird exclusion.",
      href: "/services/safety-nets",
      icon: <Shield className="w-5 h-5 text-[#161B22]" />,
      items: safetyNets,
    },
    {
      id: "invisible-grills",
      title: "Invisible Grills",
      subtitle:
        "Nylon-coated SS316 marine-grade cable grills mounted inside aluminium tracks for open views.",
      href: "/services/invisible-grills",
      icon: <Eye className="w-5 h-5 text-[#161B22]" />,
      items: invisibleGrills,
    },
  ];

  return (
    <section id="services" className="bg-[#FAFAFA] py-20 border-b border-[#E5E7EB] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
              Service Catalog
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
              Two Core Divisions, Six Tailored Installations
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              Every installation starts with an on-site measurement and physical material check at your apartment.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-extrabold text-[#161B22] hover:underline shrink-0"
          >
            <span>Compare All 6 Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-12">
          {divisions.map((division) => (
            <div key={division.id} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
                <div className="flex items-start sm:items-center gap-3">
                  <span className="p-2.5 rounded-xl bg-[#8BC34A] text-[#161B22] shrink-0">
                    {division.icon}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#161B22]">
                      {division.title} ({division.items.length})
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4B5563] mt-0.5">{division.subtitle}</p>
                  </div>
                </div>
                <Link
                  href={division.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#8BC34A] text-[#161B22] shrink-0 self-start sm:self-auto"
                >
                  <span>View {division.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {division.items.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="card-krithik overflow-hidden flex flex-col group"
                  >
                    <div className="w-full bg-[#FAFAFA] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        width={1200}
                        height={800}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-grow justify-between gap-4">
                      <div>
                        <h4 className="text-base font-extrabold text-[#161B22] mb-1.5">
                          {service.name}
                        </h4>
                        <p className="text-xs text-[#4B5563] leading-relaxed">
                          {service.shortSummary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#161B22] pt-3 border-t border-[#E5E7EB]">
                        <span>See Specifications</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#161B22] group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
