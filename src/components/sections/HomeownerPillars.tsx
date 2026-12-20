import { Eye, Ruler, Wrench, PhoneCall } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

const pillars = [
  {
    icon: <Ruler className="w-5 h-5 text-[#161B22]" />,
    title: "Exact Site Measurement First",
    description:
      "Every quote is based on physical balcony or window dimensions measured at your home rather than rough guesses.",
  },
  {
    icon: <Eye className="w-5 h-5 text-[#161B22]" />,
    title: "Unobstructed Daylight & Airflow",
    description:
      "Both low-visibility HDPE netting and slim SS316 cable grills preserve natural breeze and outward apartment views.",
  },
  {
    icon: <Wrench className="w-5 h-5 text-[#161B22]" />,
    title: "Neat Anchoring & Clean Handover",
    description:
      "Hooks and track channels sit flush against masonry surfaces, with drilling dust cleaned once tension checks finish.",
  },
  {
    icon: <PhoneCall className="w-5 h-5 text-[#161B22]" />,
    title: "Single Direct Contact Point",
    description: `Reach ${siteConfig.name} directly on ${siteConfig.phoneDisplay} from ${siteConfig.locality} for scheduling or follow-ups.`,
  },
];

export default function HomeownerPillars() {
  return (
    <section className="bg-[#FFFFFF] py-20 border-b border-[#E5E7EB]" id="why-krithik">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2.5">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
            Why Homeowners Choose Krithik
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
            Focused Workmanship Without Guesswork
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            Practical balcony and window protection shaped around residential apartment needs in {siteConfig.city}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-[#FAFAFA] rounded-2xl p-6 sm:p-8 border border-[#E5E7EB] flex items-start gap-4"
            >
              <div className="p-3 rounded-xl bg-[#F1F8E9] border border-[#8BC34A]/50 shrink-0">
                {pillar.icon}
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#161B22] mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
