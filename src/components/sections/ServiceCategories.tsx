"use client";

import Image from "next/image";
import Link from "next/link";
import { LazyMotion, m } from "framer-motion";
import { Shield, Eye, ArrowRight, Layers, Trophy } from "lucide-react";
import { getServicesByCategory, serviceCategoriesMeta, servicesList, ServiceCategory } from "@/lib/data/services";
import { siteConfig } from "@/lib/data/site";

const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);

const categoryIcons: Record<ServiceCategory, typeof Shield> = {
  "safety-nets": Shield,
  "invisible-grills": Eye,
  "cloth-hangers": Layers,
  "sports-nets": Trophy,
};

export default function ServiceCategories() {
  return (
    <LazyMotion features={loadFeatures}>
      <section className="bg-[#FAFAFA] py-20 border-b border-[#E5E7EB]" id="categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
              Four Core Service Divisions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
              Focused Safety Solutions by Category
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              {siteConfig.shortName} handles {servicesList.length} specialized netting, SS316 invisible grill, ceiling cloth hanger, and sports turf installations across {siteConfig.city} and nearby Andhra Pradesh towns.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCategoriesMeta.map((cat, idx) => {
              const IconComp = categoryIcons[cat.id];
              const count = getServicesByCategory(cat.id).length;
              return (
                <m.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                  whileHover={{ y: -4 }}
                  className="bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-xs hover:border-[#8BC34A] hover:shadow-lg transition-all flex flex-col group"
                >
                  <Link href={cat.href} className="relative h-56 w-full overflow-hidden block bg-[#FAFAFA]">
                    <Image
                      src={cat.image}
                      alt={cat.alt}
                      width={1200}
                      height={800}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#8BC34A] text-[#161B22] text-xs font-extrabold shadow">
                      {count} {count === 1 ? "Service" : "Services"}
                    </span>
                    <span className="absolute top-3 right-3 p-2.5 rounded-2xl bg-[#161B22] text-[#8BC34A] shadow transition-transform duration-300 group-hover:rotate-6">
                      <IconComp className="w-4 h-4" />
                    </span>
                  </Link>

                  <div className="p-6 flex flex-col gap-3 flex-grow">
                    <h3 className="text-xl font-extrabold text-[#161B22]">{cat.name}</h3>
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed flex-grow">
                      {cat.description}
                    </p>
                    <div className="pt-3 border-t border-[#E5E7EB]">
                      <Link
                        href={cat.href}
                        className="inline-flex items-center gap-2 text-xs font-extrabold text-[#161B22] group-hover:gap-3 transition-all"
                      >
                        <span>Explore {cat.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#161B22]" />
                      </Link>
                    </div>
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
