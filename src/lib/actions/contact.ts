"use server";

import { contactFormSchema } from "@/lib/contact-schema";
import { getDb, isDbConfigured } from "@/lib/db";
import { enquiries } from "@/lib/schema";

export interface ContactActionState {
  status: "idle" | "success" | "error";
  formError: string | null;
}

export async function submitContact(
  _previousState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const raw = Object.fromEntries(formData);
  const parsed = contactFormSchema.safeParse(raw);

  if (!parsed.success) {
    const firstError = parsed.error.issues[0];
    return { status: "error", formError: firstError?.message ?? "Validation failed." };
  }

  const { website, ...data } = parsed.data;

  // Honeypot: if the hidden field is filled, silently accept without storing
  if (website) {
    return { status: "success", formError: null };
  }

  if (isDbConfigured()) {
    try {
      await getDb().insert(enquiries).values({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: data.message,
      });
    } catch {
      return { status: "error", formError: "Could not save your message. Please try again later." };
    }
  }

  return { status: "success", formError: null };
}