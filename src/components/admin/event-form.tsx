"use client";

import { useActionState, useState } from "react";

import { CloudinaryUploadButton } from "@/components/admin/cloudinary-upload-button";
import { FormError } from "@/components/admin/form-error";
import { FormField, TextArea, TextInput } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { saveEventItem } from "@/lib/actions/events";
import type { EventActionState } from "@/lib/actions/events";

interface EventFormProps {
  readonly initialValues?: {
    id: number;
    title: string;
    description: string;
    imagePublicId: string | null;
    imageUrl: string | null;
    eventDate: Date;
    location: string;
  };
}

function toDateTimeLocal(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

export function EventForm({ initialValues }: EventFormProps) {
  const [state, formAction] = useActionState<EventActionState, FormData>(saveEventItem, {
    error: null,
  });
  const [imagePublicId, setImagePublicId] = useState(initialValues?.imagePublicId ?? "");
  const [imageUrl, setImageUrl] = useState(initialValues?.imageUrl ?? "");

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {initialValues && <input type="hidden" name="id" value={initialValues.id} />}
      <input type="hidden" name="imagePublicId" value={imagePublicId} />
      <FormError error={state.error} />

      <FormField label="Title" htmlFor="title">
        <TextInput name="title" id="title" defaultValue={initialValues?.title} required />
      </FormField>
      <FormField label="Description" htmlFor="description">
        <TextArea name="description" id="description" defaultValue={initialValues?.description} rows={5} required />
      </FormField>
      <FormField label="Location" htmlFor="location">
        <TextInput name="location" id="location" defaultValue={initialValues?.location} required />
      </FormField>
      <FormField label="Event date & time" htmlFor="eventDate">
        <TextInput
          name="eventDate"
          id="eventDate"
          type="datetime-local"
          defaultValue={initialValues ? toDateTimeLocal(initialValues.eventDate) : undefined}
          required
        />
      </FormField>

      <div>
        <p className="mb-1.5 text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
          Image
        </p>
        <div className="flex flex-col gap-3">
          <CloudinaryUploadButton
            folder="events"
            multiple={false}
            onUploaded={(info) => {
              setImagePublicId(info.publicId);
              setImageUrl(info.secureUrl);
            }}
          >
            Upload Image
          </CloudinaryUploadButton>
          <TextInput
            name="imageUrl"
            id="imageUrl"
            defaultValue={imageUrl}
            onChange={(event) => setImageUrl(event.target.value)}
            placeholder="Or paste an image URL"
          />
        </div>
      </div>

      <div>
        <SubmitButton label={initialValues ? "Save Changes" : "Create Event"} />
      </div>
    </form>
  );
}
