"use client";

import { useEffect, useSyncExternalStore } from "react";
import { dayName, formatTime, getClinicStatus } from "@/lib/clinic-hours";
import { siteConfig } from "@/lib/site-config";

/**
 * Open now / Closed badge (US-25, US-68). Pages are prerendered, so the status
 * is computed in the browser at the visitor's current instant, always in the
 * clinic's configured timezone, and refreshed every minute.
 */

const MINUTE = 60_000;

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, MINUTE / 4);
  return () => window.clearInterval(id);
}
// Round to the minute so the snapshot is stable between ticks.
const getSnapshot = () => Math.floor(Date.now() / MINUTE) * MINUTE;
const getServerSnapshot = () => null;

export default function ClinicStatusBadge({ className = "" }: { className?: string }) {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const status = now === null ? null : getClinicStatus(new Date(now));

  const configProblem = status?.state === "unconfigured" ? status.reason : null;
  useEffect(() => {
    // Reported, not invented (AC-68.2).
    if (configProblem) console.error(`[clinic-hours] Open/closed status unavailable: ${configProblem}.`);
  }, [configProblem]);

  const base =
    "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold";

  if (!status) {
    // Reserve the space before hydration to avoid layout shift.
    return <span aria-hidden="true" className={`${base} invisible ${className}`}>Open now · until 5 PM</span>;
  }

  if (status.state === "unconfigured") {
    return (
      <span className={`${base} bg-(--color-surface) text-(--color-text-muted) ${className}`}>
        Hours unavailable
      </span>
    );
  }

  const tz = siteConfig.timezone ?? "";
  if (status.state === "open") {
    return (
      <span
        className={`${base} bg-(--color-success-bg) text-(--color-success-text) ${className}`}
        title={`Clinic local time (${tz})`}
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
        Open now · until {formatTime(status.closesAt)}
      </span>
    );
  }

  const next = status.nextOpen;
  return (
    <span
      className={`${base} bg-(--color-surface) text-(--color-text-muted) ${className}`}
      title={`Clinic local time (${tz})`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      Closed
      {next && (
        <>
          {" "}· opens <abbr title={dayName(next.day)} className="no-underline">{next.day}</abbr> {formatTime(next.time)}
        </>
      )}
    </span>
  );
}
