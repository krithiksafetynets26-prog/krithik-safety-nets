import { SITE_URL, buildAbsoluteUrl, siteConfig } from "@/lib/data/site";
import { servicesList } from "@/lib/data/services";
import { confirmedAreas } from "@/lib/data/areas";

export interface SchemaBreadcrumb {
  name: string;
  item: string;
}

function buildPostalAddress(areaName?: string) {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: areaName || siteConfig.city,
    addressRegion: siteConfig.state,
    addressCountry: siteConfig.country,
  };

  if (siteConfig.streetAddress) {
    address.streetAddress = siteConfig.streetAddress;
  }
  if (siteConfig.postalCode) {
    address.postalCode = siteConfig.postalCode;
  }

  return address;
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#krithik-organization`,
    name: siteConfig.name,
    ...(SITE_URL ? { url: SITE_URL } : {}),
    logo: buildAbsoluteUrl("/images/logo/krithin-safety-nets-logo.webp"),
    image: buildAbsoluteUrl("/images/krithik-og-image.webp"),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneDisplay,
      contactType: "customer service",
      areaServed: siteConfig.country,
      availableLanguage: ["English", "Telugu", "Hindi"],
    },
  };
}

export function generateLocalBusinessSchema(areaName?: string) {
  const areasServed = areaName
    ? [{ "@type": "City", name: `${areaName}, ${siteConfig.state}` }]
    : confirmedAreas.map((area) => ({
        "@type": "City",
        name: `${area.name}, ${siteConfig.state}`,
      }));

  const areaSlug = areaName ? areaName.toLowerCase().replace(/\s+/g, "-") : null;

  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": areaSlug
      ? `${SITE_URL}/#krithik-localbusiness-${areaSlug}`
      : `${SITE_URL}/#krithik-localbusiness`,
    name: siteConfig.name,
    ...(SITE_URL
      ? {
          url: areaSlug ? buildAbsoluteUrl(`/areas/${areaSlug}`) : SITE_URL,
        }
      : {}),
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    logo: buildAbsoluteUrl("/images/logo/krithin-safety-nets-logo.webp"),
    image: buildAbsoluteUrl("/images/krithik-og-image.webp"),
    address: buildPostalAddress(`${siteConfig.locality}, ${siteConfig.city}`),
    ...(siteConfig.hours
      ? {
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "00:00",
              closes: "23:59",
            },
          ],
        }
      : {}),
    areaServed: areasServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Safety Nets & Invisible Grills Installation Services",
      itemListElement: servicesList.map((srv, idx) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: srv.name,
          provider: {
            "@type": "LocalBusiness",
            name: siteConfig.name,
          },
        },
        position: idx + 1,
      })),
    },
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#krithik-website`,
    ...(SITE_URL ? { url: SITE_URL } : {}),
    name: siteConfig.name,
    potentialAction: {
      "@type": "SearchAction",
      target: buildAbsoluteUrl("/search?q={search_term_string}"),
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateBreadcrumbSchema(links: SchemaBreadcrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: links.map((link, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: link.name,
      item: link.item.startsWith("http") ? link.item : buildAbsoluteUrl(link.item),
    })),
  };
}

export function generateServiceSchema(
  serviceName: string,
  categoryName: string,
  description: string,
  areaName?: string
) {
  const areasServed = areaName
    ? [{ "@type": "City", name: `${areaName}, ${siteConfig.state}` }]
    : confirmedAreas.map((area) => ({
        "@type": "City",
        name: `${area.name}, ${siteConfig.state}`,
      }));

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    serviceType: categoryName,
    provider: {
      "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
      name: siteConfig.name,
      telephone: siteConfig.phoneDisplay,
      email: siteConfig.email,
      logo: buildAbsoluteUrl("/images/logo/krithin-safety-nets-logo.webp"),
      image: buildAbsoluteUrl("/images/krithik-og-image.webp"),
      address: buildPostalAddress(areaName || `${siteConfig.locality}, ${siteConfig.city}`),
    },
    description,
    areaServed: areasServed,
  };
}

export function generateFAQPageSchema(faqs: { question: string; answer: string }[]) {
  return {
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
}

export function generateArticleSchema(
  title: string,
  description: string,
  image: string,
  datePublished: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: image.startsWith("http") ? image : buildAbsoluteUrl(image),
    datePublished,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      ...(SITE_URL ? { url: SITE_URL } : {}),
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: buildAbsoluteUrl("/images/logo/krithin-safety-nets-logo.webp"),
      },
    },
  };
}
