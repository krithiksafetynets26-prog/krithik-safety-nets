import { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Home } from "lucide-react";
import SearchCoreClient from "./SearchCoreClient";
import { buildAbsoluteUrl, siteConfig } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Search",
  description: `Search safety nets, invisible grills, ${siteConfig.city} service coverage, and homeowner guides.`,
  alternates: {
    canonical: "/search",
  },
  openGraph: {
    title: `Search | ${siteConfig.shortName}`,
    description: `Search services, service areas, and homeowner guides.`,
    url: buildAbsoluteUrl("/search"),
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-semibold text-[#4B5563] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#161B22] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-[#161B22] font-bold">Search</span>
        </nav>

        <div className="text-left max-w-3xl mb-10 flex flex-col gap-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#F1F8E9] border border-[#8BC34A]/60 px-3.5 py-1.5 rounded-full inline-block self-start">
            Site Search
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#161B22] tracking-tight">
            Search Services &amp; Guides
          </h1>
        </div>

        <Suspense fallback={<div className="text-sm text-[#4B5563]">Loading search...</div>}>
          <SearchCoreClient />
        </Suspense>
      </div>
    </div>
  );
}
