import Image from "next/image";
import { Check, ShieldAlert, Settings, ShieldCheck } from "lucide-react";
import { SpecItem } from "@/lib/data/services";

interface AboutProps {
  name: string;
  intro: string;
  idealFor: string;
  materialNotes: string;
  benefits: string[];
}

export function ServiceAbout({ intro, idealFor, materialNotes, benefits }: AboutProps) {
  return (
    <section className="bg-[#FFFFFF] py-16 scroll-mt-12" id="about-service">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-start">
                Service Scope
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#161B22] tracking-tight leading-tight">
                Practical Fit, Anchoring &amp; Material Choice
              </h2>
            </div>
            <p className="text-[#1F2933] text-sm sm:text-base leading-relaxed">
              {intro}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
              <div className="flex flex-col gap-3 bg-[#FAFAFA] p-5 rounded-2xl border border-[#E5E7EB]">
                <div className="flex items-center gap-2 font-bold text-[#161B22] text-sm">
                  <ShieldAlert className="w-4.5 h-4.5 text-[#161B22]" />
                  <span>Where It Fits Best</span>
                </div>
                <p className="text-[#4B5563] text-xs sm:text-sm leading-relaxed">
                  {idealFor}
                </p>
              </div>

              <div className="flex flex-col gap-3 bg-[#FAFAFA] p-5 rounded-2xl border border-[#E5E7EB]">
                <div className="flex items-center gap-2 font-bold text-[#161B22] text-sm">
                  <Settings className="w-4.5 h-4.5 text-[#161B22]" />
                  <span>Hardware &amp; Cordage</span>
                </div>
                <p className="text-[#4B5563] text-xs sm:text-sm leading-relaxed">
                  {materialNotes}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAFAFA] rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] flex flex-col gap-6">
            <h3 className="text-lg font-extrabold text-[#161B22] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#161B22]" />
              <span>Installation Highlights</span>
            </h3>
            <ul className="space-y-3.5">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#1F2933]">
                  <div className="p-1 bg-[#F1F8E9] text-[#161B22] rounded-md shrink-0 mt-0.5 border border-[#8BC34A]/60">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-semibold">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ImageCollageProps {
  name: string;
  image: string;
  supportingImages: string[];
}

export function ServiceImages({ name, image, supportingImages }: ImageCollageProps) {
  const imagesList = [image, ...supportingImages].slice(0, 5);

  return (
    <section className="bg-[#FAFAFA] py-16 border-y border-[#E5E7EB]" id="collage-gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-center">
            Visual Reference
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#161B22]">
            {name} Layout Examples
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 rounded-3xl overflow-hidden border border-[#E5E7EB] bg-[#FFFFFF]">
            <Image
              src={imagesList[0]}
              alt={`${name} reference photo`}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 200px, 33vw"
              className="w-full h-72 md:h-full object-cover"
            />
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-6">
            {imagesList.slice(1, 5).map((imgUrl, idx) => (
              <div
                key={idx}
                className="rounded-3xl overflow-hidden border border-[#E5E7EB] bg-[#FFFFFF]"
              >
                <Image
                  src={imgUrl}
                  alt={`${name} detail reference ${idx + 1}`}
                  width={1200}
                  height={800}
                  sizes="(max-width: 768px) 160px, 33vw"
                  className="w-full h-40 md:h-56 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface BenefitsProps {
  benefits: string[];
}

export function ServiceBenefits({ benefits }: BenefitsProps) {
  return (
    <section className="bg-[#FFFFFF] py-16" id="benefits-service">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-center">
            Practical Value
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#161B22]">
            Key Advantages for Apartment Residents
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-[#FAFAFA] p-6 rounded-2xl border border-[#E5E7EB] flex items-start gap-4"
            >
              <div className="p-2.5 bg-[#8BC34A] text-[#161B22] rounded-xl shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#161B22] leading-snug">{benefit}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface SpecsProps {
  specsTable: SpecItem[];
}

export function ServiceSpecs({ specsTable }: SpecsProps) {
  return (
    <section className="bg-[#FAFAFA] py-16 border-t border-[#E5E7EB]" id="specs-service">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-center">
            Material Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#161B22]">
            Technical Specifications
          </h2>
        </div>

        <div className="bg-[#FFFFFF] rounded-3xl overflow-hidden shadow-xs border border-[#E5E7EB]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#161B22] text-[#FFFFFF] font-bold">
                <th className="p-4 sm:p-5">Attribute</th>
                <th className="p-4 sm:p-5">Specification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {specsTable.map((spec, idx) => (
                <tr key={idx} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-[#4B5563] uppercase tracking-wide text-[11px] sm:text-xs">
                    {spec.label}
                  </td>
                  <td className="p-4 sm:p-5 font-semibold text-[#161B22]">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
