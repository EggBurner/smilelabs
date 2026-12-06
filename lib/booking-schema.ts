import { z } from "zod";
import { SERVICE_NAMES } from "@/lib/services";

/**
 * One Zod schema for the appointment request, used by both the Book form
 * (field-level errors as the patient types) and the API route (the
 * authoritative check before any email is sent). US-41, US-45, US-60.
 */

/** Name of the hidden spam-trap field (US-21, US-46). Real people leave it empty. */
export const HONEYPOT_FIELD = "website";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

/** YYYY-MM-DD for a date, in the local time of whoever runs this code. */
function toIsoDate(d: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function isRealDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

/**
 * Earliest date accepted. One day of slack because the clinic timezone is not
 * configured yet (Sprint 4), so the patient's "today" and the server's "today"
 * can differ.
 */
function earliestAllowedDate() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return toIsoDate(d);
}

export const bookingSchema = z.strictObject({
  name: z
    .string({ error: "Please enter your name." })
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Please keep your name under 100 characters."),
  phone: z
    .string({ error: "Please enter a phone number." })
    .trim()
    .min(1, "Please enter a phone number.")
    .max(30, "That phone number looks too long.")
    .regex(/\d/, "Please enter a phone number."),
  email: z
    .string({ error: "Please enter your email address." })
    .trim()
    .min(1, "Please enter your email address.")
    .pipe(z.email("Please enter a valid email address, like name@example.com.")),
  service: z.enum(SERVICE_NAMES, { error: "Please choose a service." }),
  preferredDate: z
    .string({ error: "Please choose a preferred date." })
    .min(1, "Please choose a preferred date.")
    .regex(DATE_RE, "Please choose a preferred date.")
    .refine(isRealDate, "Please choose a valid date.")
    .refine((v) => v >= earliestAllowedDate(), "Please choose a date that isn't in the past."),
  preferredTime: z
    .string({ error: "Please choose a preferred time." })
    .min(1, "Please choose a preferred time.")
    .regex(TIME_RE, "Please choose a preferred time."),
  message: z
    .string({ error: "Message must be text." })
    .trim()
    .max(1000, "Please keep your message under 1000 characters.")
    .optional()
    .default(""),
  [HONEYPOT_FIELD]: z.string().optional().default(""),
});

export type BookingInput = z.input<typeof bookingSchema>;
export type BookingRequest = z.output<typeof bookingSchema>;

/** The visible fields, in form order. */
export const BOOKING_FIELDS = [
  "name",
  "phone",
  "email",
  "service",
  "preferredDate",
  "preferredTime",
  "message",
] as const;
export type BookingField = (typeof BOOKING_FIELDS)[number];

export type FieldErrors = Partial<Record<BookingField, string>>;

/** First error message per field, from a failed parse. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && (BOOKING_FIELDS as readonly string[]).includes(key)) {
      const field = key as BookingField;
      out[field] ??= issue.message;
    }
  }
  return out;
}

/** Shape of every JSON response from POST /api/book. */
export type BookingResponse =
  | { ok: true }
  | { ok: false; error: "validation"; fieldErrors: FieldErrors }
  | { ok: false; error: "rate_limited"; retryAfterSeconds: number }
  | { ok: false; error: "bad_request" | "delivery_failed" | "config_error" | "server_error" };
