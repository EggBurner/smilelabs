import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// Public pages are crawlable; the booking API is not (AC-49).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
