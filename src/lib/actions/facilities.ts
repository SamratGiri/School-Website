"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { destroyCloudinaryAsset } from "@/lib/cloudinary";
import {
  createFacility,
  deleteFacility,
  getFacilityById,
  updateFacility,
} from "@/lib/queries";

export interface FacilityActionState {
  error: string | null;
}

function parseFacilityForm(formData: FormData): {
  title: string;
  description: string;
  imagePublicId: string | null;
  imageUrl: string | null;
  sortOrder: number;
} {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const imagePublicId = String(formData.get("imagePublicId") ?? "").trim() || null;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim() || null;
  const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;
  return { title, description, imagePublicId, imageUrl, sortOrder };
}

export async function saveFacility(
  _previousState: FacilityActionState,
  formData: FormData
): Promise<FacilityActionState> {
  await requireAdmin();

  const idValue = String(formData.get("id") ?? "");
  const input = parseFacilityForm(formData);

  if (!input.title || !input.description) {
    return { error: "Title and description are required." };
  }

  if (idValue) {
    await updateFacility(Number(idValue), input);
  } else {
    await createFacility(input);
  }

  revalidatePath("/facilities");
  revalidatePath("/admin/facilities", "layout");
  updateTag("facilities");
  redirect("/admin/facilities");
}

export async function deleteFacilityRow(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const item = await getFacilityById(id);
  if (item?.imagePublicId) {
    await destroyCloudinaryAsset(item.imagePublicId).catch(() => undefined);
  }
  await deleteFacility(id);

  revalidatePath("/facilities");
  revalidatePath("/admin/facilities", "layout");
  updateTag("facilities");
}
