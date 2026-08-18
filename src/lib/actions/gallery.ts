"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { destroyCloudinaryAsset } from "@/lib/cloudinary";
import {
  addGalleryImage,
  deleteGalleryImage,
  getGalleryImageById,
  updateGalleryImage,
} from "@/lib/queries";

export interface GalleryActionState {
  error: string | null;
}

export interface NewGalleryImage {
  publicId: string;
  secureUrl: string;
  width: number | null;
  height: number | null;
}

/** Adds a single uploaded image (called from the upload widget). */
export async function addGalleryPhoto(input: NewGalleryImage): Promise<GalleryActionState> {
  await requireAdmin();

  if (!input.publicId || !input.secureUrl) {
    return { error: "The uploaded image is missing Cloudinary details." };
  }

  await addGalleryImage({
    publicId: input.publicId,
    secureUrl: input.secureUrl,
    width: input.width,
    height: input.height,
    alt: "",
    tag: null,
  });

  revalidatePath("/", "layout");
  revalidatePath("/gallery", "layout");
  updateTag("gallery");
  return { error: null };
}

export async function saveGalleryPhoto(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const alt = String(formData.get("alt") ?? "").trim();
  const tag = String(formData.get("tag") ?? "").trim() || null;

  await updateGalleryImage(id, { alt, tag });
  revalidatePath("/", "layout");
  revalidatePath("/gallery", "layout");
  updateTag("gallery");
  redirect("/admin/gallery");
}

export async function deleteGalleryPhoto(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const item = await getGalleryImageById(id);
  if (item?.publicId) {
    await destroyCloudinaryAsset(item.publicId).catch(() => undefined);
  }
  await deleteGalleryImage(id);

  revalidatePath("/", "layout");
  revalidatePath("/gallery", "layout");
  revalidatePath("/admin/gallery", "layout");
  updateTag("gallery");
}
