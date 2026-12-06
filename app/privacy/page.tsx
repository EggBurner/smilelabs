import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Brightline Dental handles submitted personal information.",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto w-full max-w-[var(--container-prose)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Privacy</h1>
      <p className="mt-4 text-(--color-text-muted)">
        {siteConfig.name} collects the information you choose to submit through our appointment
        request form so our team can identify you and follow up about your visit. A full
        description of what we collect and how it&apos;s used is being finalized and will appear
        here shortly.
      </p>
    </section>
  );
}
