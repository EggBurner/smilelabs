import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: siteConfig.description, path: "/" });

const benefits = [
  {
    title: "Appointment requests, not phone tag",
    body: "Tell us what you need and when works for you online. Our team confirms the details rather than leaving you on hold.",
  },
  {
    title: "Care explained before it's delivered",
    body: "Every visit starts with a plain-language walkthrough of what's happening and why, so there are no surprises on your bill or in the chair.",
  },
  {
    title: "A team, not a rotation of strangers",
    body: "You can see who you'll be meeting before you book: names, roles, and backgrounds, not just a generic clinic photo.",
  },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] pt-10 pb-[var(--space-section)] md:pt-16">
        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <p className="text-sm font-semibold tracking-tight text-(--color-primary)">
              {siteConfig.name}
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-(--color-text) sm:text-5xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-5 max-w-prose text-lg text-(--color-text-muted)">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/book"
                className="flex min-h-(--tap-min) items-center rounded-(--radius-md) bg-(--color-primary) px-5 text-sm font-semibold text-(--color-on-primary) transition-colors duration-(--dur-fast) hover:bg-(--color-primary-hover)"
              >
                Request an appointment
              </Link>
              <a
                href={siteConfig.phoneHref}
                className="flex min-h-(--tap-min) items-center rounded-(--radius-md) border border-(--color-border-strong) px-5 text-sm font-semibold text-(--color-text) transition-colors duration-(--dur-fast) hover:bg-(--color-surface)"
              >
                Call {siteConfig.phoneDisplay}
              </a>
            </div>
            <p className="mt-6 text-sm text-(--color-text-muted)">
              Curious what we treat?{" "}
              <Link href="/services" className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
                See our services
              </Link>{" "}
              or{" "}
              <Link href="/team" className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
                meet the team
              </Link>
              .
            </p>
          </div>

          <div className="flex aspect-square items-center justify-center rounded-(--radius-xl) bg-(--color-surface-tint) shadow-(--shadow-lg) md:aspect-[4/5]">
            <svg
              viewBox="0 0 24 24"
              className="h-24 w-24 text-teal-600 md:h-32 md:w-32"
              aria-hidden="true"
              fill="none"
            >
              <path
                d="M12 3c-2.1 0-3.6 1.1-4.6 1.1-1.2 0-2.4-.6-3.4-.1C2.6 4.6 2 6.1 2 8c0 3.4 1.3 7 2.6 9.4.8 1.5 1.6 2.6 2.6 2.6.9 0 1.2-.7 1.6-2.1.4-1.5.7-3.1 1.6-3.1s1.2 1.6 1.6 3.1c.4 1.4.7 2.1 1.6 2.1 1 0 1.8-1.1 2.6-2.6C17.7 15 19 11.4 19 8c0-1.9-.6-3.4-2-4-1-.5-2.2.1-3.4.1C12.6 4.1 12 3 12 3Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </section>

      <section className="border-t border-(--color-border) bg-(--color-surface)">
        <div className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
          <h2 className="text-2xl font-bold tracking-tight text-(--color-text)">
            Why patients choose Brightline
          </h2>
          <div className="mt-8 grid gap-8 divide-y divide-(--color-border) md:grid-cols-3 md:divide-y-0 md:divide-x">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="pt-8 first:pt-0 md:pt-0 md:px-8 md:first:pl-0 md:last:pr-0">
                <h3 className="text-lg font-semibold text-(--color-text)">{benefit.title}</h3>
                <p className="mt-2 text-(--color-text-muted)">{benefit.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
