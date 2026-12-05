import { useState } from "react";
import {
  contactSchema,
  toFieldErrors,
  type ContactFieldErrors,
  type ContactInput,
} from "@/lib/contact-schema";

export type SubmitResult = { success: true } | { success: false; message: string };

const EMPTY: ContactInput = { name: "", email: "", message: "", website: "" };

export function useContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = (field: keyof ContactInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const submit = async (): Promise<SubmitResult> => {
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return { success: false, message: "Veuillez corriger les champs indiqués." };
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data: { error?: string; fieldErrors?: ContactFieldErrors } = await response
        .json()
        .catch(() => ({}));

      if (!response.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        return { success: false, message: data.error ?? "L'envoi a échoué." };
      }

      setValues(EMPTY);
      setErrors({});
      return { success: true };
    } catch {
      return { success: false, message: "Impossible de joindre le serveur. Vérifiez votre connexion." };
    } finally {
      setIsSubmitting(false);
    }
  };

  return { values, errors, isSubmitting, setField, submit };
}
