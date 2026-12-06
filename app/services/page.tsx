import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description: "Dental services offered by Brightline Dental.",
};

export default function ServicesPage() {
  return (
    <section className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Services</h1>
      <p className="mt-3 max-w-prose text-(--color-text-muted)">
        We&apos;re still publishing our service catalog. Check back soon, or{" "}
        <Link href="/contact" className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
          contact us
        </Link>{" "}
        directly to ask about a specific treatment.
      </p>
      <div className="mt-8 rounded-(--radius-lg) border border-dashed border-(--color-border-strong) bg-(--color-surface) p-8 text-center text-(--color-text-muted)">
        No services are listed yet.
      </div>
    </section>
  );
}
