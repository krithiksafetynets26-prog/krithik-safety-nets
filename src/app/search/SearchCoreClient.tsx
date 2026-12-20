"use client";

import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Search, MapPin, FileText, Wrench, HelpCircle, ArrowRight } from "lucide-react";
import { servicesList } from "@/lib/data/services";
import { confirmedAreas } from "@/lib/data/areas";
import { blogData } from "@/utils/blogData";

interface SearchMatch {
  title: string;
  description: string;
  url: string;
  type: "service" | "area" | "blog";
  typeLabel: string;
}

export default function SearchCoreClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  const activeQuery = searchParams.get("q") || "";

  const results = useMemo<SearchMatch[]>(() => {
    if (!activeQuery.trim()) {
      return [];
    }

    const term = activeQuery.toLowerCase().trim();
    const matches: SearchMatch[] = [];

    servicesList.forEach((service) => {
      if (
        service.name.toLowerCase().includes(term) ||
        service.shortSummary.toLowerCase().includes(term) ||
        service.intro.toLowerCase().includes(term)
      ) {
        matches.push({
          title: service.name,
          description: service.shortSummary,
          url: `/services/${service.slug}`,
          type: "service",
          typeLabel: service.categoryName,
        });
      }
    });

    confirmedAreas.forEach((area) => {
      if (
        area.name.toLowerCase().includes(term) ||
        area.intro.toLowerCase().includes(term) ||
        area.localities.some((loc) => loc.toLowerCase().includes(term))
      ) {
        matches.push({
          title: `${area.name} Coverage`,
          description: area.tagline,
          url: `/areas/${area.slug}`,
          type: "area",
          typeLabel: "Confirmed Area",
        });
      }
    });

    Object.values(blogData).forEach((post) => {
      if (
        post.title.toLowerCase().includes(term) ||
        post.summary.toLowerCase().includes(term) ||
        post.categoryLabel.toLowerCase().includes(term)
      ) {
        matches.push({
          title: post.title,
          description: post.summary,
          url: `/blog/${post.slug}`,
          type: "blog",
          typeLabel: "Guide",
        });
      }
    });

    return matches;
  }, [activeQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "service":
        return <Wrench className="w-4 h-4 text-[#161B22] shrink-0 mt-0.5" />;
      case "area":
        return <MapPin className="w-4 h-4 text-[#161B22] shrink-0 mt-0.5" />;
      case "blog":
        return <FileText className="w-4 h-4 text-[#161B22] shrink-0 mt-0.5" />;
      default:
        return <HelpCircle className="w-4 h-4 text-[#4B5563] shrink-0 mt-0.5" />;
    }
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSearchSubmit} className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E5E7EB] flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search balcony nets, invisible grills, Vijayawada..."
            className="w-full bg-[#FAFAFA] border border-[#E5E7EB] focus:border-[#8BC34A] pl-10 pr-4 py-3 rounded-xl text-sm text-[#1F2933] focus:outline-hidden"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold text-sm transition-colors cursor-pointer"
        >
          Search
        </button>
      </form>

      {activeQuery && (
        <div className="space-y-4">
          <p className="text-xs font-bold text-[#4B5563] uppercase tracking-wider">
            {results.length} result{results.length === 1 ? "" : "s"} for &ldquo;{activeQuery}&rdquo;
          </p>

          {results.length === 0 ? (
            <div className="bg-[#FFFFFF] rounded-2xl p-10 text-center border border-[#E5E7EB] text-sm text-[#4B5563]">
              No matching pages found. Try &ldquo;balcony&rdquo;, &ldquo;pigeon&rdquo;, &ldquo;invisible grills&rdquo;, or &ldquo;Vijayawada&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((match) => (
                <Link
                  key={match.url}
                  href={match.url}
                  className="card-krithik p-6 flex flex-col gap-2 group"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#4B5563] uppercase">
                    {getIcon(match.type)}
                    <span>{match.typeLabel}</span>
                  </div>
                  <h2 className="text-base font-extrabold text-[#161B22]">
                    {match.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed line-clamp-2">
                    {match.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#161B22] mt-2">
                    <span>Open Page</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
