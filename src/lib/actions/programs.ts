"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { createProgramItem, deleteProgramItem, updateProgramItem } from "@/lib/queries";

export interface ProgramActionState {
  error: string | null;
}

function parseProgramForm(formData: FormData): {
  title: string;
  level: string;
  description: string;
  sortOrder: number;
} {
  const title = String(formData.get("title") ?? "").trim();
  const level = String(formData.get("level") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;
  return { title, level, description, sortOrder };
}

export async function saveProgram(
  _previousState: ProgramActionState,
  formData: FormData
): Promise<ProgramActionState> {
  await requireAdmin();

  const idValue = String(formData.get("id") ?? "");
  const input = parseProgramForm(formData);

  if (!input.title || !input.level || !input.description) {
    return { error: "Title, level, and description are required." };
  }

  if (idValue) {
    await updateProgramItem(Number(idValue), input);
  } else {
    await createProgramItem(input);
  }

  revalidatePath("/academics", "layout");
  revalidatePath("/admin/programs", "layout");
  updateTag("programs");
  redirect("/admin/programs");
}

export async function deleteProgram(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  await deleteProgramItem(id);

  revalidatePath("/academics", "layout");
  revalidatePath("/admin/programs", "layout");
  updateTag("programs");
}
