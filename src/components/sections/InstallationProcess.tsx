"use client";

import { LazyMotion, m } from "framer-motion";
const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);
import { PhoneCall, Ruler, Hammer, CheckSquare } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

const steps = [
  {
    number: "01",
    icon: PhoneCall,
    title: "Schedule a Doorstep Visit",
    detail: `Call ${siteConfig.phoneDisplay} or send your locality via the booking form to choose a convenient time slot.`,
  },
  {
    number: "02",
    icon: Ruler,
    title: "Measure Spans & Inspect Samples",
    detail:
      "Technicians measure exact balcony or window openings, check railing clearances, and present HDPE net and SS316 cable samples.",
  },
  {
    number: "03",
    icon: Hammer,
    title: "Written Quote & Custom Fitting",
    detail:
      "Once you confirm the written quotation, installers drill masonry anchors or extruded aluminium channels and tension the enclosure.",
  },
  {
    number: "04",
    icon: CheckSquare,
    title: "Tension Check & Dust Cleanup",
    detail:
      "Every perimeter hook and wire clamp is pull-checked, drilling dust is swept clear, and simple care steps are shared.",
  },
];

export default function InstallationProcess() {
  return (
    <LazyMotion features={loadFeatures}>
      <section className="bg-[#FFFFFF] py-20 border-b border-[#E5E7EB]" id="process">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2.5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
              How Krithik Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
              Site Inspection &amp; Measurement Process
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              Clear doorstep steps from first call to tension check across {siteConfig.city} and our {siteConfig.state} service towns.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {/* Desktop horizontal connector */}
            <div
              className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-0.5 bg-[#E5E7EB] z-0"
              aria-hidden="true"
            />

            {steps.map((step, idx) => {
              const IconComp = step.icon;
              return (
                <m.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative z-10 flex flex-col items-center text-center bg-[#FAFAFA] rounded-3xl p-6 border border-[#E5E7EB] hover:border-[#8BC34A] transition-colors"
                >
                  <div className="relative w-16 h-16 rounded-2xl bg-[#161B22] text-[#8BC34A] flex items-center justify-center shadow-md mb-5">
                    <IconComp className="w-7 h-7" />
                    <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-[#8BC34A] text-[#161B22] text-[11px] font-extrabold shadow">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#161B22] mb-2">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">{step.detail}</p>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
