"use client";

import Image from "next/image";
import { LazyMotion, m } from "framer-motion";
const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);
import { Check } from "lucide-react";

const hardwareItems = [
  {
    title: "UV-Stabilized HDPE Safety Twine",
    image: "/images/materials/krithik-ap-hdpe-netting.webp",
    alt: "UV-treated knotted HDPE netting cordage pulled taut across a frame",
    points: [
      "Monofilament polyethylene cordage suited for outdoor glare",
      "Non-absorbent fibers resist sagging during monsoon showers",
      "Open mesh geometry maintains cross-breeze and natural light",
    ],
  },
  {
    title: "SS316 Marine-Grade Cable Core",
    image: "/images/materials/krithik-ap-ss316-cable.webp",
    alt: "Nylon-coated SS316 stainless steel cables fitted cleanly for an invisible grill",
    points: [
      "SS316 stainless steel core formulated against humid air rust",
      "Smooth clear nylon outer sleeve protects hands during cleaning",
      "Suited for wide balcony openings and bedroom window spans",
    ],
  },
  {
    title: "Powder-Coated Aluminium Tracks",
    image: "/images/materials/krithik-ap-aluminium-track.webp",
    alt: "Powder-coated aluminium mounting channel carrying tensioned grill wires",
    points: [
      "Extruded aluminium mounting channels anchored into solid masonry",
      "Concealed fastener caps keep track profiles tidy indoors",
      "Aligns vertical or horizontal wire spacing uniformly",
    ],
  },
];

export default function Materials() {
  return (
    <LazyMotion features={loadFeatures}>
      <section className="bg-[#FAFAFA] py-20 border-b border-[#E5E7EB]" id="materials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
              Material &amp; Hardware Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
              Practical Materials Built for Outdoor Exposure
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              Inspect physical HDPE twine and nylon-jacketed SS316 cable samples firsthand during your doorstep measurement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hardwareItems.map((item, idx) => (
              <m.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#E5E7EB] hover:border-[#8BC34A] shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="w-full h-56 bg-[#FAFAFA] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={1200}
                    height={800}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-grow">
                  <h3 className="text-lg font-extrabold text-[#161B22]">{item.title}</h3>
                  <ul className="space-y-2.5">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1F2933]">
                        <span className="p-1 rounded-md bg-[#F1F8E9] border border-[#8BC34A]/50 text-[#161B22] shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
