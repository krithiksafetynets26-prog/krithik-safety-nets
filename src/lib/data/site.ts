const FALLBACK_SITE_URL = "https://krithiksafetynets.in";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : FALLBACK_SITE_URL)
).replace(/\/+$/, "");

export function buildAbsoluteUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}

export const siteConfig = {
  name: "Krithik Safety Nets & Invisible Grills",
  shortName: "Krithik Safety Nets",
  phone: "8143503715",
  phoneDisplay: "+91 81435 03715",
  telHref: "tel:+918143503715",
  whatsappHref: "https://wa.me/918143503715",
  whatsappMessage:
    "Hello Krithik Safety Nets & Invisible Grills, I would like to request a free site inspection and quotation.",
  email: "krithiksafetynets26@gmail.com",
  emailHref: "mailto:krithiksafetynets26@gmail.com",
  locality: "Benz Circle",
  city: "Vijayawada",
  state: "Andhra Pradesh",
  country: "IN",
  addressLine: "Benz Circle, Vijayawada, Andhra Pradesh",
  streetAddress: null as string | null,
  postalCode: null as string | null,
  hours: "Open 24 Hours" as string | null,
  gbpUrl: null as string | null,
  gstin: null as string | null,
  udyam: null as string | null,
  proprietorName: null as string | null,
  hasVerifiedProjects: false,
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || siteConfig.whatsappMessage);
  return `${siteConfig.whatsappHref}?text=${text}`;
}

