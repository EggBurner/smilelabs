/**
 * Single authoritative source for clinic identity (US-31, US-32, US-33).
 * Header, footer, sticky bar, and later sprints (contact, SEO, JSON-LD) all
 * read from here so patient-facing values never drift between pages.
 *
 * Brightline Dental is a fictional concept-project clinic (US-71). The
 * identity fields below are invented placeholder content for that fiction,
 * not real business data.
 */

export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/team" },
  { label: "Book", href: "/book" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

export const siteConfig = {
  name: "Brightline Dental",
  tagline: "Calm, modern dental care, built around your schedule.",
  description:
    "Brightline Dental offers general and family dentistry with a focus on clear communication and minimal wait times. Request an appointment online and our team will confirm a time that works for you.",

  phoneDisplay: "(555) 010-2024",
  phoneHref: "tel:+15550102024",
  email: "hello@brightlinedental.example",
  emailHref: "mailto:hello@brightlinedental.example",

  // Fictional address (US-23). Set to null to hide it; nothing is invented in its place.
  address: {
    street: "214 Harbour Lane, Suite 3",
    locality: "Brightwater",
    region: "CA",
    postalCode: "90000",
  } as { street: string; locality: string; region: string; postalCode: string } | null,
  directions: [
    "Ground floor of the Harbour Lane medical building, next to the pharmacy.",
    "Free patient parking behind the building; enter from Mill Street.",
    "Bus routes 12 and 40 stop outside on Harbour Lane.",
    "Step-free entrance and an accessible restroom on the same floor.",
  ] as readonly string[],
  // Canonical production origin, used for metadataBase, sitemap, robots, and JSON-LD.
  url: "https://brightline.abebuilds.dev",

  // Authoritative operating hours (US-31, US-33). The badge, Contact page, and
  // JSON-LD all read these. Times are clinic-local, 24h "HH:MM". Days not
  // listed are closed. Set timezone to null to see the missing-config state (AC-68.2).
  timezone: "America/Los_Angeles" as string | null,
  hours: [
    { days: ["Mon", "Tue", "Wed", "Thu", "Fri"], opens: "08:00", closes: "17:00" },
    { days: ["Sat"], opens: "09:00", closes: "13:00" },
  ] as readonly OpeningHours[],
} as const;

export type Weekday = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export type OpeningHours = {
  days: readonly Weekday[];
  opens: string;
  closes: string;
};
