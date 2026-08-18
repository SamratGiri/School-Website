"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { destroyCloudinaryAsset } from "@/lib/cloudinary";
import { createEventItem, deleteEventItem, getEventById, updateEventItem } from "@/lib/queries";

export interface EventActionState {
  error: string | null;
}

function parseEventForm(formData: FormData): {
  title: string;
  description: string;
  imagePublicId: string | null;
  imageUrl: string | null;
  eventDate: Date;
  location: string;
} {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const imagePublicId = String(formData.get("imagePublicId") ?? "").trim() || null;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim() || null;
  const eventDateValue = String(formData.get("eventDate") ?? "").trim();
  const eventDate = eventDateValue ? new Date(eventDateValue) : new Date();
  const location = String(formData.get("location") ?? "").trim();
  return { title, description, imagePublicId, imageUrl, eventDate, location };
}

export async function saveEventItem(
  _previousState: EventActionState,
  formData: FormData
): Promise<EventActionState> {
  await requireAdmin();

  const idValue = String(formData.get("id") ?? "");
  const input = parseEventForm(formData);

  if (!input.title || !input.description || !input.location) {
    return { error: "Title, description, and location are required." };
  }

  if (idValue) {
    await updateEventItem(Number(idValue), input);
  } else {
    await createEventItem(input);
  }

  revalidatePath("/", "layout");
  revalidatePath("/events", "layout");
  updateTag("events");
  redirect("/admin/events");
}

export async function deleteEvent(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const item = await getEventById(id);
  if (item?.imagePublicId) {
    await destroyCloudinaryAsset(item.imagePublicId).catch(() => undefined);
  }
  await deleteEventItem(id);

  revalidatePath("/", "layout");
  revalidatePath("/events", "layout");
  revalidatePath("/admin/events", "layout");
  updateTag("events");
}
