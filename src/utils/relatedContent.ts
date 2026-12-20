import { servicesList, ServiceItem } from "@/lib/data/services";
import { confirmedAreas, AreaItem } from "@/lib/data/areas";
import { blogData, BlogArticle } from "./blogData";

export function getRelatedServices(category: string, currentSlug?: string): ServiceItem[] {
  return servicesList
    .filter((s) => s.category === category && s.slug !== currentSlug)
    .slice(0, 5);
}

export function getRelatedBlogs(category: string, currentSlug?: string): BlogArticle[] {
  return Object.values(blogData)
    .filter((b) => b.category === category && b.slug !== currentSlug)
    .slice(0, 3);
}

export function getRelatedAreas(currentSlug?: string): AreaItem[] {
  return confirmedAreas.filter((a) => a.slug !== currentSlug).slice(0, 5);
}
