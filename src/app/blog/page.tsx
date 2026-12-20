import { Metadata } from "next";
import Link from "next/link";
import { Home } from "lucide-react";
import BlogFilterClient from "./BlogFilterClient";
import { generateBreadcrumbSchema } from "@/utils/schema";
import { blogData } from "@/utils/blogData";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Safety Guides",
  description: `Practical guides on balcony safety nets, child safety netting, pigeon exclusion, and SS316 invisible grills in ${siteConfig.city}.`,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Safety Guides | ${siteConfig.shortName}`,
    description: `Balcony safety net and invisible grill guides for ${siteConfig.city} homes.`,
    url: buildAbsoluteUrl("/blog"),
    images: [
      {
        url: "/images/krithik-og-image.webp",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Safety Guides`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Safety Guides | ${siteConfig.shortName}`,
    description: `Guides on safety nets and SS316 invisible grills in ${siteConfig.city}.`,
    images: ["/images/krithik-og-image.webp"],
  },
};

export default async function BlogPage() {
  const posts = Object.values(blogData);

  const breadcrumbLinks = [
    { name: "Home", item: "/" },
    { name: "Guides", item: "/blog" },
  ];

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Safety Guides | ${siteConfig.name}`,
    url: buildAbsoluteUrl("/blog"),
    description: `Practical reading on safety nets and SS316 invisible grills in ${siteConfig.city}.`,
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbLinks)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#4B5563] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#161B22] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#161B22] font-bold">Guides</span>
        </nav>

        <div className="text-left max-w-3xl mb-12 flex flex-col gap-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-start">
            Homeowner Reading
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#161B22] tracking-tight leading-tight">
            Safety Net &amp; Invisible Grill Guides
          </h1>
          <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed">
            Straightforward articles on material grades, child fall prevention, pigeon netting, and balcony upkeep in {siteConfig.city}.
          </p>
        </div>

        <BlogFilterClient initialPosts={posts} />
      </div>
    </div>
  );
}
