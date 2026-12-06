import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { timezoneLabel, weeklySchedule } from "@/lib/clinic-hours";
import ClinicStatusBadge from "@/components/layout/ClinicStatusBadge";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Phone, email, address, opening hours, and directions for Brightline Dental.",
  path: "/contact",
});

const linkClass = "text-lg font-medium text-(--color-primary) underline-offset-2 hover:underline";

export default function ContactPage() {
  const { address, directions } = siteConfig;
  // Only render values that are configured (AC-22.2).
  const hasPhone = Boolean(siteConfig.phoneDisplay && siteConfig.phoneHref);
  const hasEmail = Boolean(siteConfig.email && siteConfig.emailHref);
  // Hours are shown only when both hours and a valid timezone are configured (AC-68.2).
  const schedule =
    siteConfig.hours.length > 0 && timezoneLabel(siteConfig.timezone) ? weeklySchedule() : null;

  return (
    <section className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Contact us</h1>
      <p className="mt-3 max-w-prose text-(--color-text-muted)">
        Call or email us with questions, or{" "}
        <Link href="/book" className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
          request an appointment
        </Link>{" "}
        online and we&apos;ll get back to you to confirm a time.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <dl className="space-y-6">
          {hasPhone && (
            <div>
              <dt className="text-sm font-semibold text-(--color-text-muted)">Phone</dt>
              <dd className="mt-1">
                <a href={siteConfig.phoneHref} className={linkClass}>
                  {siteConfig.phoneDisplay}
                </a>
              </dd>
            </div>
          )}
          {hasEmail && (
            <div>
              <dt className="text-sm font-semibold text-(--color-text-muted)">Email</dt>
              <dd className="mt-1">
                <a href={siteConfig.emailHref} className={linkClass}>
                  {siteConfig.email}
                </a>
              </dd>
            </div>
          )}
          {schedule && (
            <div>
              <dt className="flex flex-wrap items-center gap-2 text-sm font-semibold text-(--color-text-muted)">
                Opening hours <ClinicStatusBadge />
              </dt>
              <dd className="mt-2">
                <table className="text-(--color-text)">
                  <caption className="sr-only">Opening hours, clinic local time</caption>
                  <tbody>
                    {schedule.map((row) => (
                      <tr key={row.day}>
                        <th scope="row" className="py-0.5 pr-6 text-left font-medium">{row.label}</th>
                        <td className={`py-0.5 ${row.ranges.length ? "" : "text-(--color-text-muted)"}`}>
                          {row.ranges.length ? row.ranges.join(", ") : "Closed"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-2 text-sm text-(--color-text-muted)">Times are clinic local time ({timezoneLabel(siteConfig.timezone)}).</p>
              </dd>
            </div>
          )}
          {address && (
            <div>
              <dt className="text-sm font-semibold text-(--color-text-muted)">Address</dt>
              <dd className="mt-1">
                <address className="text-lg not-italic text-(--color-text)">
                  {address.street}
                  <br />
                  {address.locality}, {address.region} {address.postalCode}
                </address>
              </dd>
            </div>
          )}
        </dl>

        {address && directions.length > 0 && (
          <div className="rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-6">
            <h2 className="text-lg font-semibold text-(--color-text)">Finding us</h2>
            <ul className="mt-4 space-y-3 text-(--color-text)">
              {directions.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-primary)" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="mt-10 max-w-prose rounded-(--radius-md) bg-(--color-danger-bg) p-4 text-sm text-(--color-danger-text)">
        In severe pain or have heavy bleeding or swelling? Please call us rather than emailing.
      </p>
    </section>
  );
}
