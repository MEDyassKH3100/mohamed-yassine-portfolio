import { z } from "zod";

/**
 * Single source of truth for the contact form payload.
 * Shared by the React form (client-side feedback) and the
 * `/api/contact` serverless function (authoritative validation).
 * Keep this file free of path aliases so the API bundle can import it.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères.")
    .max(100, "Le nom ne peut pas dépasser 100 caractères."),
  email: z
    .string()
    .trim()
    .email("Adresse email invalide.")
    .max(254, "Adresse email trop longue."),
  message: z
    .string()
    .trim()
    .min(10, "Le message doit contenir au moins 10 caractères.")
    .max(2000, "Le message ne peut pas dépasser 2000 caractères."),
  /** Honeypot: hidden from humans, must stay empty. */
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactPayload = z.output<typeof contactSchema>;
export type ContactFieldErrors = Partial<Record<keyof ContactPayload, string>>;

export function toFieldErrors(error: z.ZodError): ContactFieldErrors {
  const flat = error.flatten().fieldErrors;
  const result: ContactFieldErrors = {};
  for (const [key, messages] of Object.entries(flat)) {
    if (messages?.[0]) result[key as keyof ContactPayload] = messages[0];
  }
  return result;
}
