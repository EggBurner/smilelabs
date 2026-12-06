/**
 * In-memory sliding-window rate limiter for the booking API (US-67).
 *
 * Counts live in this server process only: they reset on restart, and each
 * instance of a multi-instance or serverless deployment keeps its own count.
 * Swap in a shared store (e.g. Redis) if the app is scaled out.
 */

export const BOOKING_RATE_LIMIT = {
  /** Requests allowed per client within the window. */
  max: 5,
  windowMs: 10 * 60 * 1000,
} as const;

export type RateLimitResult = { allowed: true } | { allowed: false; retryAfterSeconds: number };

type Limiter = {
  check(key: string, now?: number): RateLimitResult;
  /** Test helper: forget every client. */
  reset(): void;
};

export function createRateLimiter({ max, windowMs }: { max: number; windowMs: number }): Limiter {
  // key -> timestamps (ms) of requests still inside the window, oldest first.
  const hits = new Map<string, number[]>();
  let lastSweep = 0;

  function sweep(now: number) {
    // Drop clients with no recent requests so the map can't grow without bound.
    if (now - lastSweep < windowMs) return;
    lastSweep = now;
    for (const [key, times] of hits) {
      if (times[times.length - 1] <= now - windowMs) hits.delete(key);
    }
  }

  return {
    check(key, now = Date.now()) {
      sweep(now);
      const cutoff = now - windowMs;
      const recent = (hits.get(key) ?? []).filter((t) => t > cutoff);

      if (recent.length >= max) {
        hits.set(key, recent);
        // The slot frees up when the oldest counted request leaves the window.
        const retryAfterSeconds = Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000));
        return { allowed: false, retryAfterSeconds };
      }

      recent.push(now);
      hits.set(key, recent);
      return { allowed: true };
    },
    reset() {
      hits.clear();
      lastSweep = 0;
    },
  };
}

/** Best-effort client IP from proxy headers; the hosting platform must set these. */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Shared limiter for POST /api/book; module scope keeps it alive across requests. */
export const bookingLimiter = createRateLimiter(BOOKING_RATE_LIMIT);
