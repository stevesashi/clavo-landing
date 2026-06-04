import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/structured-data";

// Served at /robots.txt — allow everything except API routes, and point
// crawlers at the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
