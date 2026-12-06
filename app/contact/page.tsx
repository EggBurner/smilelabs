import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact information for Brightline Dental.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Contact us</h1>
      <p className="mt-3 max-w-prose text-(--color-text-muted)">
        Reach Brightline Dental directly by phone or email.
      </p>

      <dl className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="text-sm font-semibold text-(--color-text-muted)">Phone</dt>
          <dd className="mt-1">
            <a
              href={siteConfig.phoneHref}
              className="text-lg font-medium text-(--color-primary) underline-offset-2 hover:underline"
            >
              {siteConfig.phoneDisplay}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-(--color-text-muted)">Email</dt>
          <dd className="mt-1">
            <a
              href={siteConfig.emailHref}
              className="text-lg font-medium text-(--color-primary) underline-offset-2 hover:underline"
            >
              {siteConfig.email}
            </a>
          </dd>
        </div>
      </dl>

      <p className="mt-10 text-sm text-(--color-text-muted)">
        Our clinic address and directions will be published here shortly.
      </p>
    </section>
  );
}
