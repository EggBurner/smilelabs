# Sprint Plan

Delivery window: **1 day**. The 6 sprints below are time-boxed execution blocks (not multi-week sprints) run back-to-back in priority order. Each sprint lists its MoSCoW priority, goal, the user stories it covers (see `userstories.md`), and the acceptance criteria that define "done" (see `acceptance-criteria.md`).

| Sprint | Priority | MoSCoW | Theme |
|---|---|---|---|
| 1 | Highest | Must Have | Foundation, navigation, Home |
| 2 | Highest | Must Have | Appointment booking core (form → validation → email) |
| 3 | Medium-High | Should Have | Services, Team, Contact, Privacy content |
| 4 | Medium-High | Should Have | SEO, structured data, clinic-hours badge |
| 5 | Medium | Could Have | Accessibility, performance, responsiveness |
| 6 | Medium | Could Have | Hardening: rate limiting, logging, disclaimers, deliverability |

---

## Sprint 1 — Foundation, Navigation & Home
**Priority:** Highest · **MoSCoW:** Must Have

**Goal:** Stand up the Next.js 16 application shell with the approved visual system and a navigable skeleton so every later sprint has a page to build into.

**User stories:** US-01, US-02, US-03, US-36, US-37, US-38, US-39

**Key acceptance criteria:** AC-01.1, AC-01.2, AC-02.1, AC-02.2, AC-03.1, AC-03.2, AC-36.1, AC-36.2, AC-37.1, AC-37.2, AC-38.1, AC-39.1, AC-39.2

**Deliverables:**
- Next.js 16 App Router + TypeScript project scaffold, Tailwind configured
- Plus Jakarta Sans applied via `next/font`; teal/white/neutral tokens (no template gradients). Avoid  Purple-to-blue or violet gradients, glowing orbs, and dark-void backgrounds. Avoid Uniform 3- or 4-card grids, glassmorphism cards, nested cards-inside-cards, and identical fade-up animations on every element.
Avoid  Buzzword-heavy lines like "unlock your potential," generic stock mockups, and made-up stats or unverified badges. Design tokens added to design-tokens.md
- Global navigation (Home, Services, Team, Book, Contact, Privacy) + mobile sticky Call/Book bar
- Home page with clinic description and benefits

---

## Sprint 2 — Appointment Booking Core
**Priority:** Highest · **MoSCoW:** Must Have

**Goal:** Deliver the clinic's primary conversion path end-to-end: a validated booking form that reliably notifies the clinic and confirms the patient, since this is the application's core business value.

**User stories:** US-08 through US-21, US-40 through US-46, US-60

**Key acceptance criteria:** AC-08.1–AC-08.2, AC-09.1–AC-21.2, AC-40.1–AC-46.2, AC-60.1–AC-60.2

**Deliverables:**
- Book page form: name, phone, email, service, preferred date/time, message, hidden honeypot
- Zod schema validating the full payload server-side before any processing
- Next.js API route with structured error handling (malformed payload, provider failure)
- Resend integration sending patient confirmation + clinic notification (all 7 fields)
- Client-side field-level validation/error states wired to the same Zod rules
- Success / retry-or-support UI states on the Book page

---

## Sprint 3 — Services, Team, Contact & Privacy
**Priority:** Medium-High · **MoSCoW:** Should Have

**Goal:** Fill out the informational pages a prospective patient needs to evaluate and trust the clinic before booking.

**User stories:** US-04, US-05, US-06, US-07, US-22, US-23, US-24, US-28, US-29, US-30, US-32, US-35

**Key acceptance criteria:** AC-04.1–AC-07.2, AC-22.1–AC-24.2, AC-28.1–AC-30.2, AC-32.1–AC-32.2, AC-35.1–AC-35.2

**Deliverables:**
- Services page sourced from one authoritative catalog shared with the Book form; empty/missing-description states handled
- Team page with name/role/profile per member; incomplete profiles suppressed, empty state handled
- Contact page with configured phone, email, address, and directions context (no fabricated values)
- Privacy page describing form data collection and follow-up/notification purposes
- Content phrasing reviewed so services/availability read as non-guaranteed and not-yet-confirmed (domain stories US-28/29)

---

## Sprint 4 — SEO, Structured Data & Clinic Status
**Priority:** Medium-High · **MoSCoW:** Should Have

**Goal:** Make the clinic discoverable and give visitors an accurate, timezone-correct sense of whether the clinic is open, backed by one authoritative hours setting.

**User stories:** US-25, US-31, US-33, US-47, US-48, US-49, US-50, US-51, US-68

**Key acceptance criteria:** AC-25.1–AC-25.2, AC-31.1–AC-31.2, AC-33.1–AC-33.2, AC-47.1–AC-51.2, AC-68.1–AC-68.2

**Deliverables:**
- Single authoritative operating-hours + clinic-identity config consumed by badge, pages, and metadata
- Open now/Closed badge computed in the clinic's configured timezone (missing-timezone reported, not invented)
- JSON-LD `Dentist` structured data matching authoritative identity
- Generated sitemap (all 6 public routes) and robots file
- Open Graph image and per-route title/description metadata

> Resolved: clinic timezone is `America/Los_Angeles`; hours are Mon–Fri 08:00–17:00, Sat 09:00–13:00, Sun closed; production URL is `https://brightline.abebuilds.dev`. All are configured in `lib/site-config.ts`.

---

## Sprint 5 — Accessibility, Performance & Responsiveness
**Priority:** Medium · **MoSCoW:** Could Have

**Goal:** Polish the delivered pages toward the stated quality bar (Lighthouse 90+, WCAG-level usability) without expanding scope.

**User stories:** US-52, US-53, US-55, US-56, US-57, US-58, US-61, US-62, US-63

**Key acceptance criteria:** AC-52.1–AC-53.2, AC-55.1–AC-58.2, AC-61.1–AC-63.2

**Deliverables:**
- Responsive, optimized images via `next/image`; font/above-the-fold asset optimization
- Verified mobile/desktop layouts with no overlap or horizontal scrolling
- Semantic landmarks/headings, labeled controls, visible focus states, WCAG contrast pass
- Layout-shift and load-time check against the Lighthouse 90+ target on all 6 public pages
- Baseline no-JS usability check on informational pages

> Done: source photos downscaled (≈24 MB → 1.4 MB) and loaded via static imports (blur placeholder, immutable cache, AVIF/WebP); skip link + focusable `<main>`; scroll padding so the sticky header/bottom bar never hide focused content; input borders at 3:1 (`--color-border-input`); message hint linked via `aria-describedby`; submitting state announced; token text pairs all ≥ 4.5:1. No-JS: all 6 pages server-render content, headings, and plain nav links; the Book form posts (no PII in the URL) and a `<noscript>` notice points to phone/email.
> Verified (owner, in browser, 2026-12-07): Lighthouse **100/100/100/100** (performance, accessibility, best practices, SEO) on all 6 public pages, mobile and desktop (AC-61, AC-62).
> Manual (owner, in browser): mobile/desktop overlap / horizontal-scroll check (AC-55).

---

## Sprint 6 — Hardening & Delivery Trust
**Priority:** Medium · **MoSCoW:** Could Have

**Goal:** Close remaining operational, security, and trust gaps before the project is considered launch-ready, within the remaining time.

**User stories:** US-42, US-44, US-54, US-59, US-64, US-65, US-66, US-67, US-69, US-70, US-71, US-72

**Key acceptance criteria:** AC-42.1–AC-42.2, AC-54.1–AC-54.2, AC-59.1–AC-59.2, AC-64.1–AC-67.3, AC-69.1–AC-72.3

**Deliverables:**
- Env-var-driven config/secrets (Resend credentials never in source control; missing values reported as config errors)
- Production build/start verification; HTTPS enforced in deployment config
- Booking API rate limiting; non-sensitive error messaging to visitors; diagnostic logging without exposing patient content
- Phone number format validation on the Book form
- Footer concept-project disclaimer (fictional clinic, no real bookings) that doesn't alter form behavior
- Resend sender address on a verified domain, with delivery reported unavailable if unverified

> Open items carried from `acceptance-criteria.md`: accepted phone format and verified Resend sender domain are not yet defined in `notes.md` — needed before AC-69/AC-72 can be finalized.

> Done (AC-67): booking API rate limit is **5 requests per client IP per 10 minutes**, in-memory sliding window (`lib/rate-limit.ts`). Every attempt counts and is checked before parsing, so a limited request never reaches Resend; the API returns `429` + `Retry-After`, and the Book page shows a wait-or-call message instead of success. Counts are per server process (reset on restart, not shared across instances).
