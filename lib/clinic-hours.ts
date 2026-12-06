import { siteConfig, type OpeningHours, type Weekday } from "@/lib/site-config";

/**
 * Open/closed logic driven only by the authoritative hours + timezone in
 * site-config (US-25, US-31, US-68). Pure functions: the same instant and the
 * same config always produce the same status, wherever they are called from.
 */

export const WEEKDAYS: readonly Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const DAY_NAMES: Record<Weekday, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

export type ClinicStatus =
  | { state: "open"; closesAt: string }
  | { state: "closed"; nextOpen: { day: Weekday; time: string } | null }
  | { state: "unconfigured"; reason: "missing-timezone" | "invalid-timezone" | "missing-hours" };

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Clinic-local weekday and minutes-since-midnight for an instant, or null if the timezone is invalid. */
export function clinicLocalTime(now: Date, timeZone: string): { day: Weekday; minutes: number } | null {
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(now);
  } catch {
    return null; // RangeError: unknown timezone
  }
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    day: get("weekday") as Weekday,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

function hoursFor(day: Weekday, hours: readonly OpeningHours[]): OpeningHours[] {
  return hours.filter((h) => h.days.includes(day));
}

export function getClinicStatus(
  now: Date,
  timeZone: string | null = siteConfig.timezone,
  hours: readonly OpeningHours[] = siteConfig.hours,
): ClinicStatus {
  // Report missing config instead of guessing (AC-68.2). Never fall back to the visitor's timezone.
  if (!timeZone) return { state: "unconfigured", reason: "missing-timezone" };
  if (hours.length === 0) return { state: "unconfigured", reason: "missing-hours" };

  const local = clinicLocalTime(now, timeZone);
  if (!local) return { state: "unconfigured", reason: "invalid-timezone" };

  for (const h of hoursFor(local.day, hours)) {
    if (local.minutes >= toMinutes(h.opens) && local.minutes < toMinutes(h.closes)) {
      return { state: "open", closesAt: h.closes };
    }
  }

  // Next opening: later today, then the following 7 days.
  const todayIndex = WEEKDAYS.indexOf(local.day);
  for (let offset = 0; offset <= 7; offset++) {
    const day = WEEKDAYS[(todayIndex + offset) % 7];
    const candidates = hoursFor(day, hours)
      .filter((h) => offset > 0 || toMinutes(h.opens) > local.minutes)
      .sort((a, b) => toMinutes(a.opens) - toMinutes(b.opens));
    if (candidates.length) return { state: "closed", nextOpen: { day, time: candidates[0].opens } };
  }
  return { state: "closed", nextOpen: null };
}

/** "08:00" → "8 AM", "13:30" → "1:30 PM". */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12} ${suffix}` : `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** One row per weekday, for the Contact page. */
export function weeklySchedule(hours: readonly OpeningHours[] = siteConfig.hours) {
  return WEEKDAYS.map((day) => {
    const ranges = hoursFor(day, hours).map((h) => `${formatTime(h.opens)} – ${formatTime(h.closes)}`);
    return { day, label: DAY_NAMES[day], ranges };
  });
}

// Generic zone names ("Pacific Time") do not change with DST, so any fixed instant works and keeps prerendering deterministic.
const FIXED_INSTANT = new Date(Date.UTC(2024, 0, 1));

/** "America/Los_Angeles" → "Pacific Time"; null when missing or invalid. */
export function timezoneLabel(timeZone: string | null): string | null {
  if (!timeZone) return null;
  try {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "longGeneric" }).formatToParts(FIXED_INSTANT);
    return parts.find((p) => p.type === "timeZoneName")?.value ?? timeZone;
  } catch {
    return null;
  }
}

export function dayName(day: Weekday): string {
  return DAY_NAMES[day];
}
