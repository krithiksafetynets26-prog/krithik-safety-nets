import type { Metadata } from "next";
import { Manrope, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import FloatingCTA from "@/components/shared/FloatingCTA";
import CookieConsent from "@/components/shared/CookieConsent";
import MobileStickyBar from "@/components/shared/MobileStickyBar";
import AttributionTracker from "@/components/shared/AttributionTracker";
import { generateLocalBusinessSchema } from "@/utils/schema";
import { SITE_URL, siteConfig } from "@/lib/data/site";
import "./globals.css";

const headingFont = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "";
const ADS_ID = process.env.NEXT_PUBLIC_ADS_ID || "";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-K3D3HRZG";
const GSC_VERIFICATION =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
  "lRiYboKmzentXgCtDOfEubJRZAe61WLdZLtu0KU4f8A";
const PRIMARY_TAG_ID = ADS_ID || GA4_ID;
const TAG_SCRIPT_SRC = GTM_ID
  ? `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  : PRIMARY_TAG_ID
    ? `https://www.googletagmanager.com/gtag/js?id=${PRIMARY_TAG_ID}`
    : "";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.city}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: `Balcony, child, pet & pigeon safety nets plus SS316 invisible grills in ${siteConfig.city}. Call ${siteConfig.phoneDisplay} for doorstep measurement.`,
  keywords: [
    "Krithik Safety Nets",
    "Krithik Safety Nets & Invisible Grills",
    "Safety Nets Vijayawada",
    "Invisible Grills Vijayawada",
    "Balcony Safety Nets Vijayawada",
    "Children Safety Nets Vijayawada",
    "Pet Safety Nets Vijayawada",
    "Pigeon Safety Nets Vijayawada",
    "Window Invisible Grills Vijayawada",
    "Benz Circle Safety Nets",
  ],
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  ...(GSC_VERIFICATION ? { verification: { google: GSC_VERIFICATION } } : {}),
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.city}, ${siteConfig.state}`,
    description: `Custom-measured HDPE safety nets and SS316 cable invisible grills in ${siteConfig.city}, ${siteConfig.state}.`,
    ...(SITE_URL ? { url: SITE_URL } : {}),
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/krithik-og-image.webp",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.city}`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.city}, ${siteConfig.state}`,
    description: `Balcony and window safety nets plus SS316 invisible grills in ${siteConfig.city}, ${siteConfig.state}.`,
    images: ["/images/krithik-og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = generateLocalBusinessSchema();
  const gtagInitSnippets = [
    GA4_ID ? `gtag('config', '${GA4_ID}', { page_path: window.location.pathname });` : "",
    ADS_ID ? `gtag('config', '${ADS_ID}');` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <html lang="en-IN" className="scroll-smooth">
      <head>
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body
        className={`${headingFont.variable} ${bodyFont.variable} antialiased bg-[#FFFFFF] text-[#1F2933] flex flex-col min-h-screen selection:bg-[#8BC34A] selection:text-[#161B22]`}
      >
        {TAG_SCRIPT_SRC && (
          <>
            <Script
              id="google-tag-loader"
              strategy="beforeInteractive"
              src={TAG_SCRIPT_SRC}
            />
            <Script
              id="google-tags"
              strategy="beforeInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  ${gtagInitSnippets}
                `,
              }}
            />
          </>
        )}

        <script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

        <AttributionTracker />
        <Navbar />
        <main className="flex-grow pt-[92px] sm:pt-[100px]">{children}</main>
        <Footer />
        <FloatingCTA />
        <MobileStickyBar />
        <CookieConsent />
      </body>
    </html>
  );
}
