import Link from "next/link";
import { NAV_ITEMS, siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t border-(--color-border) bg-(--color-surface)">
      <div className="mx-auto flex w-full max-w-[var(--container-page)] flex-col gap-4 px-[var(--space-gutter)] py-8 text-sm text-(--color-text-muted) sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {siteConfig.name}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-(--radius-sm) hover:text-(--color-text)"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-(--color-border)">
        <p className="mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] py-4 text-xs text-(--color-text-muted)">
          <span className="font-semibold text-(--color-text)">Sample project.</span>{" "}
          {siteConfig.name} is a fictional dental practice made to demonstrate a website concept.
          The clinic, team, and contact details are for demonstration only.
        </p>
      </div>
    </footer>
  );
}
