import { MetadataRoute } from "next";
import { buildAbsoluteUrl } from "@/lib/data/site";
import { servicesList } from "@/lib/data/services";
import { indexableAreas } from "@/lib/data/areas";
import { blogData } from "@/utils/blogData";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/services",
    "/areas",
    "/blog",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: buildAbsoluteUrl(route || "/"),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const categoryRoutes = [
    "/services/safety-nets",
    "/services/invisible-grills",
    "/services/cloth-hangers",
    "/services/sports-nets",
  ].map((route) => ({
    url: buildAbsoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const serviceRoutes = servicesList.map((service) => ({
    url: buildAbsoluteUrl(`/services/${service.slug}`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const areaRoutes = indexableAreas.map((area) => ({
    url: buildAbsoluteUrl(`/areas/${area.slug}`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const serviceAreaRoutes: MetadataRoute.Sitemap = [];
  servicesList.forEach((service) => {
    indexableAreas.forEach((area) => {
      serviceAreaRoutes.push({
        url: buildAbsoluteUrl(`/services/${service.slug}/${area.slug}`),
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.9,
      });
    });
  });

  const blogRoutes = Object.keys(blogData).map((slug) => ({
    url: buildAbsoluteUrl(`/blog/${slug}`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...serviceRoutes,
    ...areaRoutes,
    ...serviceAreaRoutes,
    ...blogRoutes,
  ];
}
