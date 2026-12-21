"use client";

import { useState } from "react";
import { LazyMotion, m, AnimatePresence } from "framer-motion";
const loadFeatures = () => import("@/lib/motionFeatures").then((mod) => mod.default);
import { Plus, Minus, HelpCircle } from "lucide-react";
import { siteConfig } from "@/lib/data/site";
import { claimsConfig } from "@/lib/data/claims";

interface FAQEntry {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQEntry[] = [
  {
    id: 1,
    question: `How does ${siteConfig.shortName} measure balconies and windows before quoting?`,
    answer: `Our technician visits your flat in ${siteConfig.city}, measures opening height, span width, and railing gaps with tape, presents physical HDPE netting and SS316 cable samples, and provides a written quote prior to work.`,
  },
  {
    id: 2,
    question: "How long does a balcony safety net or invisible grill installation take?",
    answer:
      "Most apartment balcony, child, pet, or pigeon safety net jobs wrap up within 2 to 4 hours, whereas balcony and window invisible grill sets generally take 3 to 6 hours depending on span count.",
  },
  {
    id: 3,
    question: "Will our apartment association (RWA) allow safety nets or invisible grills?",
    answer:
      "Inside-mounted neutral HDPE netting and slim SS316 invisible grill tracks keep exterior elevations tidy and are widely permitted across Vijayawada apartments. Checking your society facade rules before drilling is always recommended.",
  },
  {
    id: 4,
    question: "What routine maintenance do safety nets and invisible grills require?",
    answer:
      "Safety nets need only periodic dusting or a light plain-water rinse, while nylon-coated SS316 invisible grill cables wipe clean easily with a soft damp cloth without needing repainting.",
  },
  ...(claimsConfig.warrantyYears
    ? [
        {
          id: 5,
          question: `Does ${siteConfig.shortName} provide a warranty on safety nets and invisible grills?`,
          answer: `Yes. Backed by ${claimsConfig.yearsExperience ?? "seasoned"} hands-on fitting experience, we provide a ${claimsConfig.warrantyYears}-year warranty covering installation workmanship and premature material degradation under normal residential use.`,
        },
      ]
    : []),
];

export default function FAQAccordion() {
  const [openId, setOpenId] = useState<number | null>(1);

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
    <LazyMotion features={loadFeatures}>
      <section className="bg-[#FAFAFA] py-20 border-b border-[#E5E7EB]" id="faq">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
              Measurement, Timing, RWA Rules &amp; Upkeep
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`border rounded-2xl transition-colors overflow-hidden ${
                    isOpen ? "border-[#8BC34A] bg-[#F1F8E9]/50" : "border-[#E5E7EB] bg-[#FFFFFF]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer focus:outline-hidden"
                  >
                    <span className="flex items-start gap-3 text-sm sm:text-base font-bold text-[#161B22]">
                      <HelpCircle className="w-5 h-5 text-[#161B22] shrink-0 mt-0.5" />
                      <span>{faq.question}</span>
                    </span>
                    <span className="p-1.5 bg-[#F1F8E9] rounded-lg text-[#161B22] shrink-0 ml-4">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 text-[#1F2933] text-xs sm:text-sm leading-relaxed pl-[48px]">
                          <p>{faq.answer}</p>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
