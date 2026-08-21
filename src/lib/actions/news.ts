"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { destroyCloudinaryAsset } from "@/lib/cloudinary";
import { createNewsItem, deleteNewsItem, getNewsById, updateNewsItem } from "@/lib/queries";

export interface NewsActionState {
  error: string | null;
}

function parseNewsForm(formData: FormData): {
  title: string;
  excerpt: string;
  body: string;
  category: string;
  imagePublicId: string | null;
  imageUrl: string | null;
  publishedAt: Date;
} {
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim() || "Notice";
  const imagePublicId = String(formData.get("imagePublicId") ?? "").trim() || null;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim() || null;
  const publishedAtValue = String(formData.get("publishedAt") ?? "").trim();
  const publishedAt = publishedAtValue ? new Date(publishedAtValue) : new Date();
  return { title, excerpt, body, category, imagePublicId, imageUrl, publishedAt };
}

export async function saveNewsItem(
  _previousState: NewsActionState,
  formData: FormData
): Promise<NewsActionState> {
  await requireAdmin();

  const idValue = String(formData.get("id") ?? "");
  const input = parseNewsForm(formData);

  if (!input.title || !input.excerpt || !input.body) {
    return { error: "Title, excerpt, and body are required." };
  }

  if (idValue) {
    await updateNewsItem(Number(idValue), input);
  } else {
    await createNewsItem(input);
  }

  revalidatePath("/", "layout");
  revalidatePath("/news", "layout");
  updateTag("news");
  redirect("/admin/news");
}

export async function deleteNews(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const item = await getNewsById(id);
  if (item?.imagePublicId) {
    await destroyCloudinaryAsset(item.imagePublicId).catch(() => undefined);
  }
  await deleteNewsItem(id);

  revalidatePath("/", "layout");
  revalidatePath("/news", "layout");
  revalidatePath("/admin/news", "layout");
  updateTag("news");
}
