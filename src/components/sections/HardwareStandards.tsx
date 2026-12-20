import Image from "next/image";
import { Check } from "lucide-react";

const hardwareItems = [
  {
    title: "UV-Stabilized HDPE Safety Twine",
    image: "/images/materials/krithik-ap-hdpe-netting.webp",
    points: [
      "Monofilament polyethylene cordage suited for outdoor glare",
      "Non-absorbent fibers resist sagging during wet weather",
      "Open mesh maintains cross-breeze and natural daylight",
    ],
  },
  {
    title: "SS316 Marine-Grade Cable Core",
    image: "/images/materials/krithik-ap-ss316-cable.webp",
    points: [
      "SS316 stainless steel core formulated against atmospheric rust",
      "Smooth clear nylon outer sleeve protects fingers during cleaning",
      "Suited for balcony and window invisible grill spans",
    ],
  },
  {
    title: "Powder-Coated Aluminium Tracks",
    image: "/images/materials/krithik-ap-aluminium-track.webp",
    points: [
      "Extruded aluminium mounting channels anchored into concrete or reveals",
      "Concealed fastener caps keep track lines uncluttered",
      "Aligns vertical or horizontal wire spacing evenly",
    ],
  },
];

export default function HardwareStandards() {
  return (
    <section className="bg-[#FAFAFA] py-20 border-b border-[#E5E7EB]" id="materials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2.5">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
            Material &amp; Hardware Standards
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
            Practical Materials Built for Outdoor Exposure
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            Review real physical mesh and SS316 cable samples during your measurement visit before deciding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hardwareItems.map((item) => (
            <div
              key={item.title}
              className="bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-xs flex flex-col"
            >
              <div className="w-full bg-[#FAFAFA] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={1200}
                  height={800}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-52 object-cover"
                />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-grow">
                <h3 className="text-lg font-extrabold text-[#161B22]">{item.title}</h3>
                <ul className="space-y-2.5">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1F2933]">
                      <span className="p-1 rounded-md bg-[#F1F8E9] text-[#161B22] shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
