import { Resend } from "resend";
import {
  HONEYPOT_FIELD,
  bookingSchema,
  toFieldErrors,
  type BookingResponse,
} from "@/lib/booking-schema";
import { clinicNotification, patientConfirmation } from "@/lib/booking-emails";
import { getEmailConfig } from "@/lib/email-config";
import { bookingLimiter, clientIp } from "@/lib/rate-limit";

/**
 * POST /api/book: the appointment request endpoint (US-40 to US-46, US-60).
 *
 * Order matters: rate limit, parse, honeypot, Zod, config, then send. No email is sent
 * unless every earlier step passes, and the patient only sees success when
 * Resend accepts both emails.
 */

function reply(body: BookingResponse, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers });
}

export async function POST(request: Request) {
  // 0. Rate limit every attempt per client IP, before any parsing or email (AC-67.2).
  // Counting all attempts (bots tripping the honeypot included) protects the Resend quota.
  const limit = bookingLimiter.check(clientIp(request));
  if (!limit.allowed) {
    console.warn("[book] Rate limit exceeded; request rejected.");
    return reply(
      { ok: false, error: "rate_limited", retryAfterSeconds: limit.retryAfterSeconds },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  // 1. Malformed or unsupported request (AC-44.1)
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply({ ok: false, error: "bad_request" }, 415);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ ok: false, error: "bad_request" }, 400);
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return reply({ ok: false, error: "bad_request" }, 400);
  }

  // 2. Honeypot: silently discard so bots get no signal (AC-21.1, AC-46.1)
  const trap = (body as Record<string, unknown>)[HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") {
    return reply({ ok: true }, 200);
  }

  // 3. Zod validation before any processing (AC-41.1, AC-60.1, AC-60.2)
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = toFieldErrors(parsed.error);
    // An unknown key or wrong shape with no field to point at is a bad request.
    if (Object.keys(fieldErrors).length === 0) {
      return reply({ ok: false, error: "bad_request" }, 400);
    }
    return reply({ ok: false, error: "validation", fieldErrors }, 422);
  }
  const booking = parsed.data;

  // 4. Config comes from env only; missing values are reported, never guessed (AC-42.2)
  const env = getEmailConfig();
  if (!env.ok) {
    console.error("[book] Email is not configured. Missing env vars:", env.missing.join(", "));
    return reply({ ok: false, error: "config_error" }, 503);
  }
  const { apiKey, from, clinicInbox } = env.config;

  // 5. Send both emails in one Resend batch call. With strict batch validation
  // Resend rejects the whole batch if either email is invalid (AC-43, AC-44.2).
  const patient = patientConfirmation(booking);
  const clinic = clinicNotification(booking);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.batch.send(
      [
        { from, to: [clinicInbox], replyTo: booking.email, ...clinic },
        { from, to: [booking.email], ...patient },
      ],
      { batchValidation: "strict" },
    );

    if (error) {
      // Log the provider's reason, never the patient's details.
      console.error("[book] Resend rejected the emails:", error.name, error.statusCode, error.message);
      return reply({ ok: false, error: "delivery_failed" }, 502);
    }
  } catch (err) {
    console.error("[book] Unexpected error sending emails:", err instanceof Error ? err.message : "unknown");
    return reply({ ok: false, error: "server_error" }, 500);
  }

  return reply({ ok: true }, 200);
}
