"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, siteConfig } from "@/lib/site-config";
import ClinicStatusBadge from "@/components/layout/ClinicStatusBadge";

function Logomark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7 shrink-0 text-teal-600"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M12 3c-2.1 0-3.6 1.1-4.6 1.1-1.2 0-2.4-.6-3.4-.1C2.6 4.6 2 6.1 2 8c0 3.4 1.3 7 2.6 9.4.8 1.5 1.6 2.6 2.6 2.6.9 0 1.2-.7 1.6-2.1.4-1.5.7-3.1 1.6-3.1s1.2 1.6 1.6 3.1c.4 1.4.7 2.1 1.6 2.1 1 0 1.8-1.1 2.6-2.6C17.7 15 19 11.4 19 8c0-1.9-.6-3.4-2-4-1-.5-2.2.1-3.4.1C12.6 4.1 12 3 12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-(--z-nav) border-b border-(--color-border) bg-(--color-bg)/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[var(--container-page)] flex-col gap-2 px-[var(--space-gutter)] py-3 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 py-1 text-lg font-semibold tracking-tight text-(--color-text)"
          >
            <Logomark />
            {siteConfig.name}
          </Link>
          <ClinicStatusBadge />
        </div>

        <nav aria-label="Primary" className="-mx-1 overflow-x-auto">
          <ul className="flex min-w-max items-center gap-1 px-1 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-(--radius-md) px-3 transition-colors duration-(--dur-fast) ${
                      isActive
                        ? "bg-(--color-surface-tint) text-(--color-primary)"
                        : "text-(--color-text-muted) hover:bg-(--color-surface) hover:text-(--color-text)"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
