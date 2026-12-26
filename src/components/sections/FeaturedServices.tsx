"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LazyMotion, m, AnimatePresence } from "framer-motion";
import { ArrowRight, Maximize2, X } from "lucide-react";
import {
  servicesList,
  getServicesByCategory,
  ServiceCategory,
} from "@/lib/data/services";

const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);

type FilterOption = "all" | ServiceCategory;

const safetyNetCount = getServicesByCategory("safety-nets").length;
const invisibleGrillCount = getServicesByCategory("invisible-grills").length;
const clothHangerCount = getServicesByCategory("cloth-hangers").length;
const sportsNetCount = getServicesByCategory("sports-nets").length;

export default function FeaturedServices() {
  const [filter, setFilter] = useState<FilterOption>("all");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  const visibleServices =
    filter === "all"
      ? servicesList
      : servicesList.filter((svc) => svc.category === filter);

  const tabs: { id: FilterOption; label: string }[] = [
    { id: "all", label: `All Services (${servicesList.length})` },
    { id: "safety-nets", label: `Safety Nets (${safetyNetCount})` },
    { id: "invisible-grills", label: `Invisible Grills (${invisibleGrillCount})` },
    { id: "cloth-hangers", label: `Cloth Hangers (${clothHangerCount})` },
    { id: "sports-nets", label: `Sports & Cricket (${sportsNetCount})` },
  ];

  return (
    <LazyMotion features={loadFeatures}>
      <section className="bg-[#FFFFFF] py-20 border-b border-[#E5E7EB]" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
                {servicesList.length} Specialized Installations
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
                Browse Every Net, Grill, Cloth Hanger &amp; Turf Setup
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563]">
                Inspect specifications, real site photos, and maintenance answers across all residential and commercial options.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter services">
              {tabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#161B22] text-[#FFFFFF]"
                        : "bg-[#FAFAFA] border border-[#E5E7EB] text-[#1F2933] hover:border-[#8BC34A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence initial={false}>
              {visibleServices.map((service) => (
                <m.article
                  key={service.slug}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="bg-[#FAFAFA] rounded-3xl overflow-hidden border border-[#E5E7EB] hover:border-[#8BC34A] shadow-xs hover:shadow-md transition-all flex flex-col group"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-[#FFFFFF]">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImage({ src: service.image, alt: service.alt })
                      }
                      aria-label={`Enlarge ${service.name} photo`}
                      className="w-full h-full block cursor-zoom-in relative"
                    >
                      <Image
                        src={service.image}
                        alt={service.alt}
                        width={1200}
                        height={800}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 p-2 rounded-full bg-[#161B22]/80 text-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </button>
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#8BC34A] text-[#161B22] text-[11px] font-extrabold shadow pointer-events-none">
                      {service.categoryName}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col gap-3 flex-grow">
                    <h3 className="text-xl font-extrabold text-[#161B22]">{service.name}</h3>
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed flex-grow">
                      {service.shortSummary}
                    </p>
                    <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-extrabold text-[#161B22] hover:underline"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/contact"
                        className="text-xs font-bold text-[#1F2933] hover:text-[#161B22] underline"
                      >
                        Book Visit
                      </Link>
                    </div>
                  </div>
                </m.article>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Lightbox preview */}
        {lightboxImage && (
          <div
            className="fixed inset-0 z-50 bg-[#161B22]/90 flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.alt}
          >
            <div
              className="relative max-w-4xl w-full bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close enlarged photo"
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[#161B22] text-[#FFFFFF] hover:bg-[#8BC34A] hover:text-[#161B22] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                width={1200}
                height={800}
                sizes="90vw"
                className="w-full h-auto max-h-[80vh] object-contain bg-[#FAFAFA]"
              />
              <p className="p-4 text-xs sm:text-sm font-semibold text-[#161B22] bg-[#FFFFFF]">
                {lightboxImage.alt}
              </p>
            </div>
          </div>
        )}
      </section>
    </LazyMotion>
  );
}
