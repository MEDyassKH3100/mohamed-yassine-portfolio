import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import md5 from "md5";
import {
  contactSchema,
  toFieldErrors,
  type ContactFieldErrors,
  type ContactInput,
} from "@/lib/contact-schema";

export type SubmitResult = { success: boolean; message?: string };

const EMPTY: ContactInput = { name: "", email: "", message: "", website: "" };
/** Minimum delay between two successful sends from the same tab. */
const SEND_COOLDOWN_MS = 60_000;

export function useContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSentAt = useRef(0);

  const setField = (field: keyof ContactInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const submit = async (): Promise<SubmitResult> => {
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = toFieldErrors(parsed.error);
      // Filled honeypot → bot: silently pretend success, send nothing.
      if (fieldErrors.website) {
        setValues(EMPTY);
        return { success: true };
      }
      setErrors(fieldErrors);
      return { success: false, message: "Veuillez corriger les champs indiqués." };
    }

    if (Date.now() - lastSentAt.current < SEND_COOLDOWN_MS) {
      return { success: false, message: "Merci de patienter une minute avant un nouvel envoi." };
    }

    const { name, email, message } = parsed.data;
    setIsSubmitting(true);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name,
          email,
          message,
          time: new Date().toLocaleString("fr-FR", { dateStyle: "full", timeStyle: "short" }),
          emailHash: md5(email.toLowerCase()), // Gravatar key used by the EmailJS template
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );
      lastSentAt.current = Date.now();
      setValues(EMPTY);
      setErrors({});
      return { success: true };
    } catch (error: unknown) {
      const text =
        typeof error === "object" && error !== null && "text" in error
          ? String((error as { text: unknown }).text)
          : undefined;
      return { success: false, message: text || "L'envoi a échoué. Réessayez plus tard." };
    } finally {
      setIsSubmitting(false);
    }
  };

  return { values, errors, isSubmitting, setField, submit };
}
