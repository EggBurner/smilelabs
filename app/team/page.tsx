import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the Brightline Dental team.",
};

export default function TeamPage() {
  return (
    <section className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Our team</h1>
      <p className="mt-3 max-w-prose text-(--color-text-muted)">
        We&apos;re putting together team profiles now. In the meantime, feel free to{" "}
        <Link href="/book" className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
          request an appointment
        </Link>{" "}
        and we&apos;ll introduce you when you visit.
      </p>
      <div className="mt-8 rounded-(--radius-lg) border border-dashed border-(--color-border-strong) bg-(--color-surface) p-8 text-center text-(--color-text-muted)">
        No team members are listed yet.
      </div>
    </section>
  );
}
