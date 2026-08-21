"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { destroyCloudinaryAsset } from "@/lib/cloudinary";
import {
  createStaffItem,
  deleteStaffItem,
  getStaffById,
  updateStaffItem,
} from "@/lib/queries";

export interface StaffActionState {
  error: string | null;
}

function parseStaffForm(formData: FormData): {
  name: string;
  position: string;
  department: string;
  email: string | null;
  phone: string | null;
  imagePublicId: string | null;
  imageUrl: string | null;
  sortOrder: number;
} {
  const name = String(formData.get("name") ?? "").trim();
  const position = String(formData.get("position") ?? "").trim();
  const department = String(formData.get("department") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim() || null;
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const imagePublicId = String(formData.get("imagePublicId") ?? "").trim() || null;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim() || null;
  const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;
  return { name, position, department, email, phone, imagePublicId, imageUrl, sortOrder };
}

export async function saveStaffItem(
  _previousState: StaffActionState,
  formData: FormData
): Promise<StaffActionState> {
  await requireAdmin();

  const idValue = String(formData.get("id") ?? "");
  const input = parseStaffForm(formData);

  if (!input.name || !input.position || !input.department) {
    return { error: "Name, position, and department are required." };
  }

  if (idValue) {
    await updateStaffItem(Number(idValue), input);
  } else {
    await createStaffItem(input);
  }

  revalidatePath("/", "layout");
  revalidatePath("/staff", "layout");
  updateTag("staff");
  redirect("/admin/staff");
}

export async function deleteStaff(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const item = await getStaffById(id);
  if (item?.imagePublicId) {
    await destroyCloudinaryAsset(item.imagePublicId).catch(() => undefined);
  }
  await deleteStaffItem(id);

  revalidatePath("/", "layout");
  revalidatePath("/staff", "layout");
  revalidatePath("/admin/staff", "layout");
  updateTag("staff");
}