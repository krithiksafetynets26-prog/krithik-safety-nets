import { MetadataRoute } from "next";
import { buildAbsoluteUrl } from "@/lib/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/test/",
        "/temp/",
        "/development/",
        "/api/",
        "/_next/",
      ],
    },
    sitemap: buildAbsoluteUrl("/sitemap.xml"),
  };
}
