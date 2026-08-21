"use server";

import { revalidatePath, updateTag } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { deleteEnquiry, markEnquiryRead } from "@/lib/queries";

export async function markEnquiryReadAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (id) await markEnquiryRead(id);
  revalidatePath("/admin/enquiries", "layout");
  updateTag("enquiries");
}

export async function deleteEnquiryAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (id) await deleteEnquiry(id);
  revalidatePath("/admin/enquiries", "layout");
  updateTag("enquiries");
}