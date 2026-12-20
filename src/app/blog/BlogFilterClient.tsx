"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, Clock, User, ArrowRight } from "lucide-react";
import { BlogArticle } from "@/utils/blogData";

interface BlogFilterClientProps {
  initialPosts: BlogArticle[];
}

const filters = [
  { value: "all", label: "All Guides" },
  { value: "safety-nets", label: "Safety Nets" },
  { value: "invisible-grills", label: "Invisible Grills" },
];

export default function BlogFilterClient({ initialPosts }: BlogFilterClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPosts = initialPosts.filter((post) => {
    const matchesFilter = activeFilter === "all" || post.category === activeFilter;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-[#FFFFFF] p-5 rounded-3xl border border-[#E5E7EB]">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4B5563]" />
          <input
            type="text"
            placeholder="Search guides..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAFAFA] border border-[#E5E7EB] focus:border-[#8BC34A] px-10 py-3 rounded-xl text-sm text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#8BC34A]/30 transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full capitalize cursor-pointer transition-colors ${
                activeFilter === filter.value
                  ? "bg-[#8BC34A] text-[#161B22]"
                  : "bg-[#FAFAFA] hover:bg-[#F1F8E9] text-[#1F2933] border border-[#E5E7EB]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="text-center py-20 bg-[#FFFFFF] rounded-3xl border border-[#E5E7EB] flex flex-col items-center gap-3">
          <p className="text-[#4B5563] font-semibold">No articles match that search.</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setActiveFilter("all");
            }}
            className="text-xs font-extrabold text-[#161B22] underline"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="card-krithik overflow-hidden group flex flex-col h-full"
            >
              <div className="w-full bg-[#FAFAFA] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={1200}
                  height={800}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow text-left">
                <div className="flex items-center gap-3.5 text-[11px] text-[#4B5563] font-bold uppercase mb-3">
                  <span className="bg-[#F1F8E9] text-[#161B22] px-2.5 py-1 rounded-sm border border-[#8BC34A]/50">
                    {post.categoryLabel}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readingTime}</span>
                  </span>
                </div>

                <h2 className="text-base font-extrabold text-[#161B22] mb-2 line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-[#4B5563] text-xs sm:text-sm leading-relaxed mb-5 line-clamp-3">
                  {post.summary}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB] mt-auto text-[11px] text-[#4B5563] font-semibold">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    <span>{post.author}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.publishedAt}</span>
                  </span>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#161B22]"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
