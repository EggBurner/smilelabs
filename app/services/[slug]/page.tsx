import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getListedServices, getServiceBySlug } from "@/lib/services";

export function generateStaticParams() {
  // Cache Components requires at least one param; the catalog always has entries.
  return getListedServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  return pageMetadata({ title: service.name, description: service.description, path: `/services/${service.slug}` });
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <article className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-[var(--space-section)]">
      <nav aria-label="Breadcrumb" className="text-sm text-(--color-text-muted)">
        <Link href="/services" className="font-medium text-(--color-primary) underline-offset-2 hover:underline">
          Services
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span aria-current="page">{service.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-(--color-text)">{service.name}</h1>
          <p className="mt-4 max-w-prose text-lg text-(--color-text-muted)">{service.description}</p>

          <div className="mt-8 space-y-4 max-w-prose text-(--color-text)">
            {service.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h2 className="mt-10 text-xl font-semibold text-(--color-text)">What a typical visit involves</h2>
          <ol className="mt-4 space-y-3">
            {service.whatToExpect.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--color-surface-tint) text-sm font-semibold text-(--color-primary)"
                >
                  {i + 1}
                </span>
                <span className="pt-0.5 text-(--color-text)">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8 max-w-prose text-sm text-(--color-text-muted)">
            Every mouth is different, so your dentist will confirm what&apos;s right for you at your visit. Results and
            timings vary from person to person.
          </p>
        </div>

        <aside className="lg:pt-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-(--radius-xl) bg-(--color-surface) shadow-(--shadow-md)">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              placeholder="blur"
              preload
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover"
            />
          </div>

          <dl className="mt-6 divide-y divide-(--color-border) rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface)">
            <div className="px-5 py-4">
              <dt className="text-sm font-semibold text-(--color-text-muted)">Typical time</dt>
              <dd className="mt-1 text-(--color-text)">{service.duration}</dd>
            </div>
            <div className="px-5 py-4">
              <dt className="text-sm font-semibold text-(--color-text-muted)">Often suits</dt>
              <dd className="mt-1 text-(--color-text)">{service.goodFor}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="inline-flex min-h-(--tap-min) items-center rounded-(--radius-md) bg-(--color-primary) px-5 text-sm font-semibold text-(--color-on-primary) transition-colors duration-(--dur-fast) hover:bg-(--color-primary-hover)"
            >
              Request an appointment
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-(--tap-min) items-center rounded-(--radius-md) border border-(--color-border-strong) px-5 text-sm font-semibold text-(--color-text) transition-colors duration-(--dur-fast) hover:bg-(--color-surface)"
            >
              All services
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
