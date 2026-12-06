import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "How Brightline Dental handles information submitted through the appointment request form.",
  path: "/privacy",
});

const collected = [
  ["Name", "So we know who the request is from."],
  ["Phone number", "So we can call or text you to confirm or adjust a time."],
  ["Email address", "To send you a copy of your request and follow up about it."],
  ["Service", "So the right team member can review the request."],
  ["Preferred date and time", "As a starting point for finding a time that works. It isn't a confirmed booking."],
  ["Message (optional)", "Anything extra you choose to tell us before the visit."],
] as const;

export default function PrivacyPage() {
  return (
    <section className="mx-auto w-full max-w-[var(--container-prose)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Privacy</h1>
      <p className="mt-4 text-(--color-text-muted)">
        This page explains what {siteConfig.name} collects when you use our appointment request form, and what we
        use it for.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-(--color-text)">What the appointment form collects</h2>
      <p className="mt-3 text-(--color-text)">
        We only ask for what we need to respond to your request. The form doesn&apos;t ask for medical history,
        insurance, or payment details.
      </p>
      <dl className="mt-5 divide-y divide-(--color-border) border-y border-(--color-border)">
        {collected.map(([field, why]) => (
          <div key={field} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
            <dt className="font-semibold text-(--color-text)">{field}</dt>
            <dd className="text-(--color-text-muted)">{why}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-(--color-text-muted)">
        The form also contains a hidden field that people never see or fill in. It only exists to filter out
        automated spam.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-(--color-text)">How we use it</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-(--color-text)">
        <li>
          <strong className="font-semibold">Notifying the clinic.</strong> When you submit the form, the details are
          emailed to our front desk so a team member can review your request.
        </li>
        <li>
          <strong className="font-semibold">Confirming receipt.</strong> We email you a copy so you know the request
          arrived. This copy is not an appointment confirmation.
        </li>
        <li>
          <strong className="font-semibold">Following up.</strong> We use your phone number or email to confirm,
          reschedule, or ask a question about your visit.
        </li>
      </ul>
      <p className="mt-4 text-(--color-text)">
        We don&apos;t sell your information or use it for marketing. Emails are sent through a third-party email
        delivery provider acting on our behalf.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-(--color-text)">Questions or changes</h2>
      <p className="mt-3 text-(--color-text)">
        To ask about, correct, or remove information you&apos;ve sent us, email{" "}
        <a
          href={siteConfig.emailHref}
          className="font-medium text-(--color-primary) underline-offset-2 hover:underline"
        >
          {siteConfig.email}
        </a>{" "}
        or call{" "}
        <a
          href={siteConfig.phoneHref}
          className="font-medium text-(--color-primary) underline-offset-2 hover:underline"
        >
          {siteConfig.phoneDisplay}
        </a>
        .
      </p>
    </section>
  );
}
