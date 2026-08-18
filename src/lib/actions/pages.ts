"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { updatePage } from "@/lib/queries";
import type { PageContent, PageSlug } from "@/types/content";

const EDITABLE_PAGES: readonly PageSlug[] = ["home", "about", "academics", "admissions", "contact"];

export interface PageActionState {
  error: string | null;
}

export async function savePage(
  _previousState: PageActionState,
  formData: FormData
): Promise<PageActionState> {
  await requireAdmin();

  const slug = String(formData.get("slug") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const contentJson = String(formData.get("content") ?? "");

  if (!EDITABLE_PAGES.includes(slug as PageSlug)) {
    return { error: "That page is not editable." };
  }
  if (!title) {
    return { error: "Title is required." };
  }

  let content: PageContent;
  try {
    content = JSON.parse(contentJson) as PageContent;
  } catch {
    return { error: "Page content is invalid. Please reload and try again." };
  }

  await updatePage(slug, title, content);
  revalidatePath("/", "layout");
  revalidatePath(`/${slug === "home" ? "" : slug}`);
  updateTag("pages");
  redirect("/admin/pages");
}
