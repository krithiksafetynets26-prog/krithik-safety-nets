import SplitHero from "@/components/sections/SplitHero";
import ServiceMatrix from "@/components/sections/ServiceMatrix";
import InspectionSteps from "@/components/sections/InspectionSteps";
import HardwareStandards from "@/components/sections/HardwareStandards";
import HomeownerPillars from "@/components/sections/HomeownerPillars";
import VijayawadaCoverage from "@/components/sections/VijayawadaCoverage";
import HomeFAQ from "@/components/sections/HomeFAQ";
import ContactForm from "@/components/forms/ContactForm";
import { generateWebSiteSchema } from "@/utils/schema";
import { siteConfig } from "@/lib/data/site";

export default function Home() {
  const webSiteSchema = generateWebSiteSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />

      <SplitHero />
      <ServiceMatrix />
      <InspectionSteps />
      <HardwareStandards />
      <HomeownerPillars />
      <VijayawadaCoverage />
      <HomeFAQ />
      <ContactForm />

      {siteConfig.gbpUrl && (
        <section className="bg-[#FFFFFF] py-14 border-t border-[#E5E7EB]">
          <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
            <h2 className="text-2xl font-extrabold text-[#161B22]">
              Google Business Profile
            </h2>
            <p className="text-sm text-[#4B5563]">
              See updates and local profile details for {siteConfig.name}.
            </p>
            <a
              href={siteConfig.gbpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lime inline-flex items-center justify-center px-6 py-3 text-sm"
            >
              Open Google Profile
            </a>
          </div>
        </section>
      )}
    </>
  );
}
