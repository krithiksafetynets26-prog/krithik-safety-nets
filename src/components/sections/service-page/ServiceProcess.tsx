"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Ruler,
  PhoneCall,
  ShieldCheck,
  CheckSquare,
  Hammer,
  Activity,
  Wrench,
  Award,
  Clock,
  Heart,
  ArrowRight,
  HelpCircle,
  Plus,
  Minus,
} from "lucide-react";
import { ServiceItem, FAQItem } from "@/lib/data/services";
import { confirmedAreas } from "@/lib/data/areas";
import { siteConfig } from "@/lib/data/site";

export function ServiceTimeline() {
  const steps = [
    { id: 1, title: "Site Visit", icon: <PhoneCall className="w-5 h-5" />, desc: "Call or submit your locality to book a slot." },
    { id: 2, title: "Measurement", icon: <Ruler className="w-5 h-5" />, desc: "Measure balcony or window spans on site." },
    { id: 3, title: "Sample Check", icon: <Wrench className="w-5 h-5" />, desc: "Inspect physical mesh and SS316 cable gauge." },
    { id: 4, title: "Anchoring", icon: <Hammer className="w-5 h-5" />, desc: "Fit masonry hooks or aluminium tracks cleanly." },
    { id: 5, title: "Tensioning", icon: <Activity className="w-5 h-5" />, desc: "Pull-check corner hooks and cable spacing." },
    { id: 6, title: "Cleanup", icon: <CheckSquare className="w-5 h-5" />, desc: "Clear drilling dust and share upkeep tips." },
  ];

  return (
    <section className="bg-[#FFFFFF] py-16 border-t border-[#E5E7EB]" id="process-timeline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 flex flex-col gap-2.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-center">
            Installation Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#161B22]">
            6-Step Site-to-Finish Sequence
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {steps.map((step) => (
            <div
              key={step.id}
              className="flex flex-col items-center text-center p-4 rounded-2xl bg-[#FAFAFA] border border-[#E5E7EB]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#8BC34A] text-[#161B22] flex items-center justify-center mb-4 relative font-bold">
                {step.icon}
                <div className="absolute -top-1.5 -right-1.5 bg-[#161B22] text-[#FFFFFF] text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#FFFFFF]">
                  {step.id}
                </div>
              </div>
              <h3 className="text-sm font-bold text-[#161B22] mb-1.5">{step.title}</h3>
              <p className="text-[#4B5563] text-xs leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceWhyChoose() {
  const cards = [
    {
      label: "Trained Crew",
      icon: <Wrench className="w-5 h-5 text-[#161B22]" />,
      desc: "Focused on flush masonry anchoring and balanced perimeter tension.",
    },
    {
      label: "Durable Materials",
      icon: <ShieldCheck className="w-5 h-5 text-[#161B22]" />,
      desc: "UV-stabilized HDPE netting and nylon-coated SS316 marine cables.",
    },
    {
      label: "Written Quotes",
      icon: <Award className="w-5 h-5 text-[#161B22]" />,
      desc: "Pricing shared in writing after exact site measurement.",
    },
    {
      label: "Single-Visit Setup",
      icon: <Clock className="w-5 h-5 text-[#161B22]" />,
      desc: "Standard residential jobs generally finish within one visit.",
    },
    {
      label: "Direct Local Contact",
      icon: <Heart className="w-5 h-5 text-[#161B22]" />,
      desc: `Speak directly with our ${siteConfig.locality} team on ${siteConfig.phoneDisplay}.`,
    },
    {
      label: "Clean Finish",
      icon: <CheckSquare className="w-5 h-5 text-[#161B22]" />,
      desc: "Dust cleared and balcony edges wiped tidy before handover.",
    },
  ];

  return (
    <section className="bg-[#FAFAFA] py-16 border-t border-[#E5E7EB]" id="why-choose-krithik">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-center">
            Workmanship
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#161B22]">
            Why Choose {siteConfig.name}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E5E7EB] flex items-start gap-4"
            >
              <div className="p-3 bg-[#F1F8E9] rounded-xl shrink-0">{card.icon}</div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold text-[#161B22]">{card.label}</h3>
                <p className="text-[#4B5563] text-xs leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface RelatedProps {
  related: ServiceItem[];
  categoryName: string;
  currentServiceSlug?: string;
}

export function ServiceRelated({ related, categoryName, currentServiceSlug }: RelatedProps) {
  return (
    <section className="bg-[#FFFFFF] py-16 border-t border-[#E5E7EB]" id="related-content">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h3 className="text-lg font-extrabold text-[#161B22] border-b border-[#E5E7EB] pb-3">
              More in {categoryName}
            </h3>
            <div className="flex flex-col gap-3">
              {related.slice(0, 5).map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="flex items-center justify-between p-4 bg-[#FAFAFA] hover:bg-[#F1F8E9] border border-[#E5E7EB] rounded-xl transition-colors group"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-[#161B22]">{service.name}</span>
                    <span className="text-[11px] text-[#4B5563]">
                      On-site measurement in {siteConfig.city}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#161B22] group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-extrabold text-[#161B22] border-b border-[#E5E7EB] pb-3">
                Confirmed Coverage
              </h3>
              <div className="flex flex-wrap gap-2">
                {confirmedAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={
                      currentServiceSlug
                        ? `/services/${currentServiceSlug}/${area.slug}`
                        : `/areas/${area.slug}`
                    }
                    className="text-xs font-bold px-4 py-2 bg-[#F1F8E9] hover:bg-[#8BC34A] border border-[#8BC34A]/60 rounded-lg text-[#161B22] transition-colors flex items-center gap-1.5"
                  >
                    <span>
                      {area.name}, {siteConfig.state}
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-extrabold text-[#161B22] border-b border-[#E5E7EB] pb-3">
                Homeowner Guides
              </h3>
              <Link
                href="/blog"
                className="p-4 bg-[#FAFAFA] hover:bg-[#F1F8E9] border border-[#E5E7EB] rounded-xl flex items-center justify-between transition-colors"
              >
                <span className="text-xs font-bold text-[#161B22]">
                  Read Balcony &amp; Window Safety Guides
                </span>
                <ArrowRight className="w-4 h-4 text-[#161B22]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FAQsProps {
  faqs: FAQItem[];
  serviceName: string;
}

export function ServiceFAQs({ faqs, serviceName }: FAQsProps) {
  const [openId, setOpenId] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="bg-[#FAFAFA] py-16 border-t border-[#E5E7EB]" id="faqs-service">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-center">
            Service FAQs
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#161B22]">
            {serviceName} — Common Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openId === idx;
            return (
              <div
                key={idx}
                className={`border rounded-2xl transition-colors ${
                  isOpen ? "border-[#8BC34A] bg-[#F1F8E9]/50" : "border-[#E5E7EB] bg-[#FFFFFF]"
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 text-left cursor-pointer focus:outline-hidden"
                >
                  <span className="flex items-start gap-3 text-sm sm:text-base font-bold text-[#161B22]">
                    <HelpCircle className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </span>
                  <span className="p-1.5 bg-[#F1F8E9] rounded-lg text-[#161B22] shrink-0 ml-4">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-[#1F2933] text-xs sm:text-sm leading-relaxed pl-[46px]">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
