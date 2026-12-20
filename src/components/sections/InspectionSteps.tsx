import { PhoneCall, Ruler, Hammer, CheckSquare } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

const steps = [
  {
    number: "01",
    icon: <PhoneCall className="w-5 h-5 text-[#161B22]" />,
    title: "Schedule a Doorstep Visit",
    detail: `Call ${siteConfig.phoneDisplay} or send your locality via the form below to pick a convenient slot.`,
  },
  {
    number: "02",
    icon: <Ruler className="w-5 h-5 text-[#161B22]" />,
    title: "Measure Openings & Inspect Samples",
    detail:
      "We measure exact balcony or window spans on site, check railing gaps, and show physical HDPE net and SS316 cable samples.",
  },
  {
    number: "03",
    icon: <Hammer className="w-5 h-5 text-[#161B22]" />,
    title: "Written Quote & Clean Fitting",
    detail:
      "Once you confirm the written quotation, technicians drill masonry anchors or aluminium tracks and tension the barrier neatly.",
  },
  {
    number: "04",
    icon: <CheckSquare className="w-5 h-5 text-[#161B22]" />,
    title: "Tension Check & Dust Cleanup",
    detail:
      "Every corner hook or cable clamp is pull-checked, drilling dust is cleared, and basic care instructions are shared.",
  },
];

export default function InspectionSteps() {
  return (
    <section className="bg-[#FFFFFF] py-20 border-b border-[#E5E7EB]" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2.5">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
            How Krithik Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
            Site Inspection &amp; Measurement Process
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            Straightforward steps from first inquiry to a clean, tension-checked balcony or window installation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-[#FAFAFA] rounded-2xl p-6 border border-[#E5E7EB] flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="p-3 rounded-xl bg-[#8BC34A] text-[#161B22]">
                  {step.icon}
                </span>
                <span className="text-xs font-extrabold tracking-widest text-[#4B5563]">
                  STEP {step.number}
                </span>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#161B22] mb-1.5">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
