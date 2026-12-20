"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
    }
  };

  return (
    <form onSubmit={handleSearchSubmit} className="relative w-full max-w-xs" role="search">
      <label htmlFor="header-search" className="sr-only">
        Search {siteConfig.shortName}
      </label>
      <input
        type="text"
        id="header-search"
        placeholder="Search safety nets, grills, guides..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-[#FAFAFA] border border-[#E5E7EB] focus:bg-[#FFFFFF] focus:border-[#8BC34A] text-[#1F2933] text-xs px-9 py-2.5 rounded-full focus:outline-hidden transition-all duration-200"
      />
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#4B5563] pointer-events-none" />
      <button type="submit" className="sr-only">
        Search
      </button>
    </form>
  );
}
