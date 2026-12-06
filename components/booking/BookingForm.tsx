"use client";

import { useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import {
  BOOKING_FIELDS,
  HONEYPOT_FIELD,
  bookingSchema,
  toFieldErrors,
  type BookingField,
  type BookingResponse,
  type FieldErrors,
} from "@/lib/booking-schema";
import { SERVICES } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

type Values = Record<BookingField, string>;
type Status = "idle" | "submitting" | "success" | "error";

const EMPTY: Values = {
  name: "",
  phone: "",
  email: "",
  service: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
};

/** Helper text linked to its control with aria-describedby (AC-56.1). */
const HINTS: Partial<Record<BookingField, string>> = {
  message: "Anything we should know, like symptoms, nerves, or accessibility needs.",
};

const noopSubscribe = () => () => {};

function todayIso() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Runs the shared Zod schema and returns the errors for every field. */
function validate(values: Values): FieldErrors {
  const result = bookingSchema.safeParse(values);
  return result.success ? {} : toFieldErrors(result.error);
}

const inputClass =
  "mt-1.5 block w-full min-h-(--tap-min) rounded-(--radius-md) border bg-(--color-bg) px-3.5 py-2.5 text-base text-(--color-text) transition-colors duration-(--dur-fast) placeholder:text-(--color-neutral-400) aria-[invalid=true]:border-(--color-danger-text) border-(--color-border-input) hover:border-(--color-neutral-600)";

export default function BookingForm() {
  const id = useId();
  const statusRef = useRef<HTMLDivElement>(null);

  // Read the date on the client only: a prerendered "today" would go stale.
  const minDate = useSyncExternalStore(noopSubscribe, todayIso, () => undefined);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<BookingField, boolean>>>({});
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  /** Minutes until the API accepts another request, when it rate-limited us (AC-67.3). */
  const [retryMinutes, setRetryMinutes] = useState<number | null>(null);

  const fieldId = (f: BookingField) => `${id}-${f}`;
  const errorId = (f: BookingField) => `${id}-${f}-error`;
  const hintId = (f: BookingField) => `${id}-${f}-hint`;

  /** Re-check one field against the shared schema (AC-15.2, AC-45.1). */
  function checkField(field: BookingField, next: Values) {
    const message = validate(next)[field];
    setErrors((prev) => {
      if (prev[field] === message) return prev;
      const copy = { ...prev };
      if (message) copy[field] = message;
      else delete copy[field];
      return copy;
    });
  }

  function onChange(field: BookingField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    // Only nag once the patient has left the field or tried to submit.
    if (touched[field]) checkField(field, next);
  }

  function onBlur(field: BookingField) {
    setTouched((t) => ({ ...t, [field]: true }));
    checkField(field, values);
  }

  function focusFirstError(errs: FieldErrors) {
    const first = BOOKING_FIELDS.find((f) => errs[f]);
    if (first) document.getElementById(fieldId(first))?.focus();
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    const allErrors = validate(values);
    setTouched(Object.fromEntries(BOOKING_FIELDS.map((f) => [f, true])));
    setErrors(allErrors);
    if (Object.keys(allErrors).length > 0) {
      focusFirstError(allErrors);
      return;
    }

    setStatus("submitting");
    let data: BookingResponse | null = null;
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [HONEYPOT_FIELD]: honeypot }),
      });
      data = (await res.json().catch(() => null)) as BookingResponse | null;
    } catch {
      data = null; // network failure or route unavailable (AC-40.2)
    }

    if (data?.ok) {
      setStatus("success");
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    if (data && data.error === "validation") {
      setErrors(data.fieldErrors);
      setStatus("idle");
      focusFirstError(data.fieldErrors);
      return;
    }

    setRetryMinutes(
      data && data.error === "rate_limited" ? Math.max(1, Math.ceil(data.retryAfterSeconds / 60)) : null,
    );
    setStatus("error");
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  function startOver() {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-(--radius-lg) border border-(--color-border) bg-(--color-success-bg) p-6 outline-none md:p-8"
      >
        <h2 className="text-xl font-bold text-(--color-success-text)">We&apos;ve received your request</h2>
        <p className="mt-2 text-(--color-text)">
          Thanks, {values.name.trim().split(/\s+/)[0]}. We&apos;ve sent a copy to{" "}
          <span className="font-medium">{values.email.trim()}</span>. This isn&apos;t a confirmed booking yet. Someone
          from our team will be in touch to confirm a time.
        </p>
        <p className="mt-4 rounded-(--radius-md) bg-(--color-warning-bg) px-4 py-3 text-sm text-(--color-warning-text)">
          <span className="font-semibold">Sample project.</span> {siteConfig.name} is a fictional practice made to
          demonstrate a website concept. No appointment has been made and no one will contact you about this request.
        </p>
        <button
          type="button"
          onClick={startOver}
          className="mt-5 inline-flex min-h-(--tap-min) items-center rounded-(--radius-md) border border-(--color-border-strong) bg-(--color-bg) px-5 text-sm font-semibold text-(--color-text) transition-colors duration-(--dur-fast) hover:bg-(--color-surface)"
        >
          Send another request
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={onSubmit} method="post" noValidate aria-busy={submitting} aria-describedby={`${id}-legend`} className="space-y-6">
      <p id={`${id}-legend`} className="text-sm text-(--color-text-muted)">
        Fields marked <span className="font-semibold text-(--color-text)">Required</span> must be filled in.
      </p>

      {status === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="rounded-(--radius-md) border border-(--color-danger-text)/30 bg-(--color-danger-bg) p-4 text-(--color-danger-text) outline-none"
        >
          <p className="font-semibold">We couldn&apos;t send your request.</p>
          {retryMinutes ? (
            <p className="mt-1 text-sm">
              We&apos;ve received several requests from your connection in a short time. Your details are still
              here. Please wait about {retryMinutes} {retryMinutes === 1 ? "minute" : "minutes"} before trying
              again, or call us on{" "}
              <a href={siteConfig.phoneHref} className="font-semibold underline underline-offset-2">
                {siteConfig.phoneDisplay}
              </a>
              .
            </p>
          ) : (
            <>
              <p className="mt-1 text-sm">
                Your details are still here. Please try again, or call us on{" "}
                <a href={siteConfig.phoneHref} className="font-semibold underline underline-offset-2">
                  {siteConfig.phoneDisplay}
                </a>
                .
              </p>
              <button
                type="submit"
                className="mt-3 inline-flex min-h-(--tap-min) items-center rounded-(--radius-md) bg-(--color-danger-solid) px-4 text-sm font-semibold text-white"
              >
                Try again
              </button>
            </>
          )}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" required field="name" errors={errors} fieldId={fieldId} errorId={errorId}>
          <input
            type="text"
            autoComplete="name"
            className={inputClass}
            {...common("name")}
          />
        </Field>

        <Field label="Phone" required field="phone" errors={errors} fieldId={fieldId} errorId={errorId}>
          <input type="tel" autoComplete="tel" inputMode="tel" className={inputClass} {...common("phone")} />
        </Field>

        <Field
          label="Email"
          required
          field="email"
          errors={errors}
          fieldId={fieldId}
          errorId={errorId}
          className="sm:col-span-2"
        >
          <input type="email" autoComplete="email" inputMode="email" className={inputClass} {...common("email")} />
        </Field>

        <Field
          label="Service"
          required
          field="service"
          errors={errors}
          fieldId={fieldId}
          errorId={errorId}
          className="sm:col-span-2"
        >
          <select className={inputClass} {...common("service")}>
            <option value="" disabled>
              Choose a service
            </option>
            {SERVICES.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Preferred date" required field="preferredDate" errors={errors} fieldId={fieldId} errorId={errorId}>
          <input type="date" min={minDate} className={inputClass} {...common("preferredDate")} />
        </Field>

        <Field label="Preferred time" required field="preferredTime" errors={errors} fieldId={fieldId} errorId={errorId}>
          <input type="time" step={900} className={inputClass} {...common("preferredTime")} />
        </Field>

        <Field
          label="Message"
          field="message"
          errors={errors}
          fieldId={fieldId}
          errorId={errorId}
          className="sm:col-span-2"
          hint={HINTS.message}
          hintId={hintId}
        >
          <textarea rows={4} maxLength={1000} className={`${inputClass} resize-y`} {...common("message")} />
        </Field>
      </div>

      {/* Spam trap: hidden from people and screen readers, filled in by bots (US-21). */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-${HONEYPOT_FIELD}`}>Leave this field empty</label>
        <input
          id={`${id}-${HONEYPOT_FIELD}`}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-(--tap-min) items-center justify-center rounded-(--radius-md) bg-(--color-primary) px-6 text-base font-semibold text-(--color-on-primary) transition-colors duration-(--dur-fast) hover:bg-(--color-primary-hover) disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? "Sending request…" : "Send appointment request"}
        </button>
        <p className="text-sm text-(--color-text-muted)">We&apos;ll confirm the time with you before it&apos;s booked.</p>
      </div>
      <p role="status" className="sr-only">
        {submitting ? "Sending your appointment request." : ""}
      </p>
    </form>
  );

  function common(field: BookingField) {
    const hasError = Boolean(errors[field]);
    return {
      id: fieldId(field),
      name: field,
      value: values[field],
      required: field !== "message",
      "aria-required": field !== "message",
      "aria-invalid": hasError,
      "aria-describedby":
        [HINTS[field] ? hintId(field) : null, hasError ? errorId(field) : null].filter(Boolean).join(" ") ||
        undefined,
      onChange: (e: { target: { value: string } }) => onChange(field, e.target.value),
      onBlur: () => onBlur(field),
    };
  }
}

function Field({
  label,
  required = false,
  field,
  errors,
  fieldId,
  errorId,
  hint,
  hintId,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  field: BookingField;
  errors: FieldErrors;
  fieldId: (f: BookingField) => string;
  errorId: (f: BookingField) => string;
  hint?: string;
  hintId?: (f: BookingField) => string;
  className?: string;
  children: React.ReactNode;
}) {
  const error = errors[field];
  return (
    <div className={className}>
      <label htmlFor={fieldId(field)} className="flex items-baseline justify-between gap-3 text-sm font-semibold text-(--color-text)">
        {label}
        <span className={`text-xs font-medium ${required ? "text-(--color-text)" : "text-(--color-text-muted)"}`}>
          {required ? "Required" : "Optional"}
        </span>
      </label>
      {hint && (
        <p id={hintId?.(field)} className="mt-1 text-sm text-(--color-text-muted)">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={errorId(field)} className="mt-1.5 text-sm font-medium text-(--color-danger-text)">
          {error}
        </p>
      )}
    </div>
  );
}
