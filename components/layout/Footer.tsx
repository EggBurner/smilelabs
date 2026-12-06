import Link from "next/link";
import { NAV_ITEMS, siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    // Mobile bottom padding clears the fixed MobileStickyBar (tap target + p-2 + border + safe area).
    <footer className="border-t border-(--color-border) bg-(--color-surface) pb-[calc(var(--tap-min)+1rem+1px+env(safe-area-inset-bottom))] md:pb-0">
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
