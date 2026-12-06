import type { Metadata } from "next";
import { NAV_ITEMS, siteConfig } from "@/lib/site-config";
import { dayName } from "@/lib/clinic-hours";

/**
 * SEO helpers (US-33, US-47, US-51). Everything is derived from site-config so
 * pages, metadata, and structured data can't drift apart.
 */

/** Public, indexable routes: the primary navigation. Sitemap reads this (AC-48.2). */
export const PUBLIC_ROUTES = NAV_ITEMS.map((item) => item.href);

// A route that sets its own openGraph replaces the parent's, including the image from
// app/opengraph-image.tsx, so every route references that image explicitly (AC-50.1).
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: ${siteConfig.tagline}`,
};

/** Per-route title, description, canonical URL, and matching Open Graph fields. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const ogTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_US",
      url: path,
      title: ogTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [OG_IMAGE] },
  };
}

/** schema.org Dentist built only from configured values; unset values are omitted, not invented (AC-47.2). */
export function dentistJsonLd() {
  const { address } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${siteConfig.url}/#dentist`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/opengraph-image`,
    telephone: siteConfig.phoneHref.replace(/^tel:/, ""),
    email: siteConfig.email,
    ...(address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: address.street,
        addressLocality: address.locality,
        addressRegion: address.region,
        postalCode: address.postalCode,
        addressCountry: "US",
      },
    }),
    ...(siteConfig.timezone &&
      siteConfig.hours.length > 0 && {
        openingHoursSpecification: siteConfig.hours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days.map(dayName),
          opens: h.opens,
          closes: h.closes,
        })),
      }),
  };
}

/** Serialize for a <script type="application/ld+json">, escaping "<" per the Next.js JSON-LD guide. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
