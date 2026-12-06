import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import BookingForm from "@/components/booking/BookingForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
  title: "Book an appointment",
  description: "Request an appointment at Brightline Dental online. Choose a service and a preferred time, and our team will contact you to confirm.",
  path: "/book",
});

export default function BookPage() {
  return (
    <section className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Request an appointment</h1>
          <p className="mt-3 max-w-prose text-(--color-text-muted)">
            Tell us what you need and when suits you. Booking here reflects your preferred time. The clinic still
            confirms every request before it&apos;s final.
          </p>
          <p className="mt-4 max-w-prose text-(--color-text-muted)">
            Prefer to talk? Call us on{" "}
            <a href={siteConfig.phoneHref} className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
              {siteConfig.phoneDisplay}
            </a>
            .
          </p>
          <p className="mt-4 max-w-prose rounded-(--radius-md) bg-(--color-danger-bg) p-4 text-sm text-(--color-danger-text)">
            In severe pain or have heavy bleeding or swelling? Please call us rather than using this form.
          </p>
        </div>

        <div className="rounded-(--radius-lg) border border-(--color-border) bg-(--color-bg) p-5 shadow-(--shadow-sm) sm:p-8">
          <noscript>
            <p className="mb-6 rounded-(--radius-md) bg-(--color-warning-bg) p-4 text-sm text-(--color-warning-text)">
              The online request form needs JavaScript, which seems to be turned off. Please call us on{" "}
              <a href={siteConfig.phoneHref} className="font-semibold underline underline-offset-2">
                {siteConfig.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={siteConfig.emailHref} className="font-semibold underline underline-offset-2">
                {siteConfig.email}
              </a>{" "}
              to request an appointment.
            </p>
          </noscript>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
