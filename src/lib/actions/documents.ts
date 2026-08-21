"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { destroyCloudinaryAsset } from "@/lib/cloudinary";
import {
  createDocumentItem,
  deleteDocumentItem,
  getDocumentById,
  updateDocumentItem,
} from "@/lib/queries";

export interface DocumentActionState {
  error: string | null;
}

function parseDocumentForm(formData: FormData): {
  title: string;
  category: string;
  description: string | null;
  fileUrl: string;
  filePublicId: string | null;
  sortOrder: number;
} {
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim() || "Form";
  const description = String(formData.get("description") ?? "").trim() || null;
  const fileUrl = String(formData.get("fileUrl") ?? "").trim();
  const filePublicId = String(formData.get("filePublicId") ?? "").trim() || null;
  const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;
  return { title, category, description, fileUrl, filePublicId, sortOrder };
}

export async function saveDocumentItem(
  _previousState: DocumentActionState,
  formData: FormData
): Promise<DocumentActionState> {
  await requireAdmin();

  const idValue = String(formData.get("id") ?? "");
  const input = parseDocumentForm(formData);

  if (!input.title || !input.fileUrl) {
    return { error: "Title and file URL are required." };
  }

  if (idValue) {
    await updateDocumentItem(Number(idValue), input);
  } else {
    await createDocumentItem(input);
  }

  revalidatePath("/", "layout");
  revalidatePath("/downloads", "layout");
  updateTag("documents");
  redirect("/admin/documents");
}

export async function deleteDocument(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const item = await getDocumentById(id);
  if (item?.filePublicId) {
    await destroyCloudinaryAsset(item.filePublicId).catch(() => undefined);
  }
  await deleteDocumentItem(id);

  revalidatePath("/", "layout");
  revalidatePath("/downloads", "layout");
  revalidatePath("/admin/documents", "layout");
  updateTag("documents");
}