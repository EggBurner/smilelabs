import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Book an appointment",
  description: "Request an appointment at Brightline Dental.",
};

export default function BookPage() {
  return (
    <section className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Request an appointment</h1>
      <p className="mt-3 max-w-prose text-(--color-text-muted)">
        Our online appointment request form is coming very soon. Until then, call us at{" "}
        <a href={siteConfig.phoneHref} className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
          {siteConfig.phoneDisplay}
        </a>{" "}
        and we&apos;ll find a time that works for you. Booking here reflects your preferred time. The clinic
        still confirms every request before it&apos;s final.
      </p>
      <div className="mt-8 rounded-(--radius-lg) border border-dashed border-(--color-border-strong) bg-(--color-surface) p-8 text-center text-(--color-text-muted)">
        The appointment request form isn&apos;t available yet.
      </div>
    </section>
  );
}
