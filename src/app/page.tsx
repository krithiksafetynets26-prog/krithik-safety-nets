import HeroCarousel from "@/components/sections/HeroCarousel";
import MarqueeTicker from "@/components/sections/MarqueeTicker";
import ServiceCategories from "@/components/sections/ServiceCategories";
import FeaturedServices from "@/components/sections/FeaturedServices";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import InstallationProcess from "@/components/sections/InstallationProcess";
import Materials from "@/components/sections/Materials";
import ServiceAreas from "@/components/sections/ServiceAreas";
import FAQAccordion from "@/components/sections/FAQAccordion";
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

      <HeroCarousel />
      <MarqueeTicker />
      <ServiceCategories />
      <FeaturedServices />
      <WhyChooseUs />
      <InstallationProcess />
      <Materials />
      <ServiceAreas />
      <FAQAccordion />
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
