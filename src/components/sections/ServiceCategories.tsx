"use client";

import Image from "next/image";
import Link from "next/link";
import { LazyMotion, m } from "framer-motion";
const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);
import { Shield, Eye, ArrowRight } from "lucide-react";
import { getServicesByCategory } from "@/lib/data/services";
import { siteConfig } from "@/lib/data/site";

const safetyNetsCount = getServicesByCategory("safety-nets").length;
const invisibleGrillsCount = getServicesByCategory("invisible-grills").length;

const categories = [
  {
    title: "Safety Nets",
    countText: `${safetyNetsCount} Installations`,
    href: "/services/safety-nets",
    image: "/images/services/krithik-ap-balcony-safety-net.webp",
    alt: "Taut UV-treated HDPE balcony safety mesh fitted across an apartment ledge",
    icon: Shield,
    summary:
      "Knotted HDPE netting tailored for apartment balconies, young toddlers, indoor pets, and utility ledges needing pigeon exclusion.",
    ctaLabel: "Browse Safety Nets",
  },
  {
    title: "Invisible Grills",
    countText: `${invisibleGrillsCount} Installations`,
    href: "/services/invisible-grills",
    image: "/images/services/krithik-ap-balcony-invisible-grill.webp",
    alt: "Slim nylon-coated SS316 cable balcony invisible grill inside extruded aluminium track",
    icon: Eye,
    summary:
      "Nylon-coated SS316 stainless steel wires anchored inside powder-coated aluminium channels for balconies and sliding residential windows.",
    ctaLabel: "Browse Invisible Grills",
  },
];

export default function ServiceCategories() {
  return (
    <LazyMotion features={loadFeatures}>
      <section className="bg-[#FAFAFA] py-20 border-b border-[#E5E7EB]" id="categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
              Our Two Core Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
              Focused Safety Solutions by Category
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              {siteConfig.shortName} installs six specific netting and SS316 wire barriers across {siteConfig.city} and nearby Andhra Pradesh towns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {categories.map((cat, idx) => {
              const IconComp = cat.icon;
              return (
                <m.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-xs hover:border-[#8BC34A] hover:shadow-lg transition-all flex flex-col group"
                >
                  <Link href={cat.href} className="relative h-64 w-full overflow-hidden block bg-[#FAFAFA]">
                    <Image
                      src={cat.image}
                      alt={cat.alt}
                      width={1200}
                      height={800}
                      sizes="(max-width: 768px) 200px, 50vw"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#8BC34A] text-[#161B22] text-xs font-extrabold shadow">
                      {cat.countText}
                    </span>
                    <span className="absolute top-3 right-3 p-2.5 rounded-2xl bg-[#161B22] text-[#8BC34A] shadow transition-transform duration-300 group-hover:rotate-6">
                      <IconComp className="w-5 h-5" />
                    </span>
                  </Link>

                  <div className="p-6 sm:p-8 flex flex-col gap-4 flex-grow">
                    <h3 className="text-2xl font-extrabold text-[#161B22]">{cat.title}</h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed flex-grow">
                      {cat.summary}
                    </p>
                    <div className="pt-2 border-t border-[#E5E7EB]">
                      <Link
                        href={cat.href}
                        className="inline-flex items-center gap-2 text-sm font-extrabold text-[#161B22] group-hover:gap-3 transition-all"
                      >
                        <span>{cat.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 text-[#161B22]" />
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
