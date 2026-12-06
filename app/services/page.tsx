import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { getListedServices } from "@/lib/services";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description: "Checkups and cleans, fillings, whitening, children's dentistry, emergency appointments, and consultations at Brightline Dental.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getListedServices();

  return (
    <section className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <h1 className="text-3xl font-bold tracking-tight text-(--color-text)">Services</h1>
      <p className="mt-3 max-w-prose text-(--color-text-muted)">
        General and family dentistry for all ages. Select a service to see what a visit involves. Not sure which one
        you need? Pick the closest match when you book, or{" "}
        <Link href="/contact" className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
          contact us
        </Link>{" "}
        and we&apos;ll help.
      </p>

      {services.length === 0 ? (
        <div className="mt-8 rounded-(--radius-lg) border border-dashed border-(--color-border-strong) bg-(--color-surface) p-8 text-center text-(--color-text-muted)">
          No services are listed yet.
        </div>
      ) : (
        <ul className="mt-10 divide-y divide-(--color-border) border-y border-(--color-border)">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex items-center gap-4 py-5 sm:gap-8"
              >
                <div className="relative aspect-[4/3] w-[5.5rem] shrink-0 overflow-hidden rounded-(--radius-md) bg-(--color-surface) sm:w-32">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes="(min-width: 640px) 8rem, 5.5rem"
                    className="object-cover"
                  />
                </div>
                <div className="grid min-w-0 flex-1 gap-1 md:grid-cols-[14rem_1fr] md:items-center md:gap-8">
                  <h2 className="text-lg font-semibold text-(--color-text) group-hover:text-(--color-primary)">
                    {s.name}
                  </h2>
                  <p className="max-w-prose text-(--color-text-muted)">{s.description}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl text-(--color-primary) transition-transform duration-(--dur-fast) group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10">
        <Link
          href="/book"
          className="inline-flex min-h-(--tap-min) items-center rounded-(--radius-md) bg-(--color-primary) px-5 text-sm font-semibold text-(--color-on-primary) transition-colors duration-(--dur-fast) hover:bg-(--color-primary-hover)"
        >
          Request an appointment
        </Link>
      </div>
    </section>
  );
}
