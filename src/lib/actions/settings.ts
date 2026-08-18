"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { setSetting } from "@/lib/queries";

export interface SettingsActionState {
  error: string | null;
}

export async function saveSettings(
  _previousState: SettingsActionState,
  formData: FormData
): Promise<SettingsActionState> {
  await requireAdmin();

  const school = {
    name: String(formData.get("school.name") ?? "").trim(),
    shortName: String(formData.get("school.shortName") ?? "").trim(),
    tagline: String(formData.get("school.tagline") ?? "").trim(),
  };
  const contact = {
    address: String(formData.get("contact.address") ?? "").trim(),
    email: String(formData.get("contact.email") ?? "").trim(),
    phone: String(formData.get("contact.phone") ?? "").trim(),
  };
  const socialLinks = [
    {
      label: "Facebook",
      href: String(formData.get("social.facebook") ?? "").trim(),
      icon: "facebook",
    },
    {
      label: "YouTube",
      href: String(formData.get("social.youtube") ?? "").trim(),
      icon: "youtube",
    },
  ];

  if (!school.name || !contact.email) {
    return { error: "School name and contact email are required." };
  }

  await setSetting("school", school);
  await setSetting("contact", contact);
  await setSetting("socialLinks", socialLinks);

  revalidatePath("/", "layout");
  updateTag("settings");
  redirect("/admin/settings");
}
