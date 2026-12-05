import { z } from "zod";

/**
 * Single source of truth for the contact form payload.
 * Shared by the React form (client-side feedback) and the
 * `/api/contact` serverless function (authoritative validation).
 * Keep this file free of path aliases so the API bundle can import it.
 *
 * Validation messages are language-neutral codes: the UI translates them
 * (see `contact.fieldErrors` in src/i18n/translations.ts).
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "name_min").max(100, "name_max"),
  email: z.string().trim().email("email_invalid").max(254, "email_max"),
  message: z.string().trim().min(10, "message_min").max(2000, "message_max"),
  /** Honeypot: hidden from humans, must stay empty. */
  website: z.string().max(0, "honeypot").optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactPayload = z.output<typeof contactSchema>;

export type ContactFieldErrorCode =
  | "name_min"
  | "name_max"
  | "email_invalid"
  | "email_max"
  | "message_min"
  | "message_max"
  | "honeypot";
export type ContactFieldErrors = Partial<Record<keyof ContactPayload, ContactFieldErrorCode>>;

/** Request-level outcomes returned by the API (`{ error }`) or detected by the client. */
export type ContactErrorCode =
  | "invalid_request"
  | "invalid_data"
  | "rate_limited"
  | "unavailable"
  | "send_failed"
  | "network";

export function toFieldErrors(error: z.ZodError): ContactFieldErrors {
  const flat = error.flatten().fieldErrors;
  const result: ContactFieldErrors = {};
  for (const [key, messages] of Object.entries(flat)) {
    if (messages?.[0]) result[key as keyof ContactPayload] = messages[0] as ContactFieldErrorCode;
  }
  return result;
}
