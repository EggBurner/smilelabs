import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { PUBLIC_ROUTES } from "@/lib/seo";
import { getListedServices } from "@/lib/services";

// All public indexable routes (AC-48.1), derived from navigation and the service catalog (AC-48.2).
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...PUBLIC_ROUTES, ...getListedServices().map((s) => `/services/${s.slug}`)];
  return routes.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/services/") ? 0.6 : 0.8,
  }));
}
