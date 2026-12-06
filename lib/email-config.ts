import "server-only";

/**
 * Resend settings, read only from environment variables (US-42, US-54).
 * Nothing here is ever hard-coded; a missing value is a config error, not a
 * silent fallback.
 */
export type EmailConfig = {
  apiKey: string;
  from: string;
  clinicInbox: string;
};

const REQUIRED = {
  apiKey: "RESEND_KEY",
  from: "RESEND_FROM_EMAIL",
  clinicInbox: "CLINIC_NOTIFICATION_EMAIL",
} as const;

export function getEmailConfig():
  | { ok: true; config: EmailConfig }
  | { ok: false; missing: string[] } {
  const missing: string[] = [];
  const values = {} as Record<keyof EmailConfig, string>;

  for (const [key, envName] of Object.entries(REQUIRED) as [keyof EmailConfig, string][]) {
    const value = process.env[envName]?.trim();
    if (value) values[key] = value;
    else missing.push(envName);
  }

  return missing.length ? { ok: false, missing } : { ok: true, config: values };
}
