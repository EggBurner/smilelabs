import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-(--z-bottom-bar) border-t border-(--color-border) bg-(--color-bg) pb-[max(env(safe-area-inset-bottom),0px)] shadow-(--shadow-lg) md:hidden"
      role="region"
      aria-label="Quick actions"
    >
      <div className="grid grid-cols-2 gap-2 p-2">
        <a
          href={siteConfig.phoneHref}
          className="flex min-h-(--tap-min) items-center justify-center gap-2 rounded-(--radius-md) border border-(--color-border-strong) text-sm font-semibold text-(--color-text) transition-colors duration-(--dur-fast) active:bg-(--color-surface)"
        >
          Call
        </a>
        <Link
          href="/book"
          className="flex min-h-(--tap-min) items-center justify-center gap-2 rounded-(--radius-md) bg-(--color-primary) text-sm font-semibold text-(--color-on-primary) transition-colors duration-(--dur-fast) active:bg-(--color-primary-hover)"
        >
          Book
        </Link>
      </div>
    </div>
  );
}
