import "server-only";
import type { BookingRequest } from "@/lib/booking-schema";
import { siteConfig } from "@/lib/site-config";

/**
 * Builds the two appointment emails (US-17, US-20, US-34). Both name the
 * clinic, and the clinic copy carries all seven submitted values.
 */

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** "2026-12-08" -> "Tuesday, 8 December 2026" without timezone shifts. */
function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "14:30" -> "2:30 pm" */
function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

function rows(pairs: [string, string][]) {
  const text = pairs.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = pairs
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#5F747B;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:6px 0;color:#121A1D;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  return { text, html: `<table style="border-collapse:collapse;font-size:15px">${html}</table>` };
}

const SAMPLE_PROJECT_NOTICE = `Sample project: ${siteConfig.name} is a fictional practice made to demonstrate a website concept. No appointment has been made and no one will contact you about this request.`;

function wrap(inner: string) {
  return `<div style="font-family:'Plus Jakarta Sans',Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#121A1D;line-height:1.6">
<p style="margin:0 0 16px;font-weight:700;color:#167D80">${escapeHtml(siteConfig.name)}</p>
${inner}
</div>`;
}

export function patientConfirmation(req: BookingRequest) {
  const details = rows([
    ["Service", req.service],
    ["Preferred date", formatDate(req.preferredDate)],
    ["Preferred time", formatTime(req.preferredTime)],
  ]);
  const firstName = req.name.split(/\s+/)[0];

  const text = `Hi ${firstName},

Thanks for sending an appointment request to ${siteConfig.name}. We've received it.

${details.text}

This is a request, not a confirmed booking yet. Someone from our team will contact you to confirm a time.

If you need to change anything, call us on ${siteConfig.phoneDisplay}.

${siteConfig.name}

---
${SAMPLE_PROJECT_NOTICE}`;

  const html = wrap(`<p>Hi ${escapeHtml(firstName)},</p>
<p>Thanks for sending an appointment request to ${escapeHtml(siteConfig.name)}. We've received it.</p>
${details.html}
<p>This is a request, not a confirmed booking yet. Someone from our team will contact you to confirm a time.</p>
<p>If you need to change anything, call us on ${escapeHtml(siteConfig.phoneDisplay)}.</p>
<p style="margin-top:24px;padding:12px 16px;border-radius:8px;background:#FFF4E0;color:#8A5200;font-size:14px">${escapeHtml(SAMPLE_PROJECT_NOTICE)}</p>`);

  return {
    subject: `${siteConfig.name}: we've received your appointment request`,
    text,
    html,
  };
}

export function clinicNotification(req: BookingRequest) {
  const details = rows([
    ["Name", req.name],
    ["Phone", req.phone],
    ["Email", req.email],
    ["Service", req.service],
    ["Preferred date", formatDate(req.preferredDate)],
    ["Preferred time", formatTime(req.preferredTime)],
    ["Message", req.message || "(none)"],
  ]);

  return {
    subject: `New appointment request: ${req.name}, ${req.service}`,
    text: `New appointment request via the ${siteConfig.name} website.\n\n${details.text}\n\nReply to this email to contact the patient.`,
    html: wrap(`<p>New appointment request via the ${escapeHtml(siteConfig.name)} website.</p>
${details.html}
<p style="color:#5F747B;font-size:14px">Reply to this email to contact the patient.</p>`),
  };
}
