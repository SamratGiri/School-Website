"use client";

import { useActionState, useState } from "react";

import { CloudinaryUploadButton } from "@/components/admin/cloudinary-upload-button";
import { FormError } from "@/components/admin/form-error";
import { FormField, TextArea, TextInput } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { saveFacility } from "@/lib/actions/facilities";
import type { FacilityActionState } from "@/lib/actions/facilities";

interface FacilityFormProps {
  readonly initialValues?: {
    id: number;
    title: string;
    description: string;
    imagePublicId: string | null;
    imageUrl: string | null;
    sortOrder: number;
  };
}

export function FacilityForm({ initialValues }: FacilityFormProps) {
  const [state, formAction] = useActionState<FacilityActionState, FormData>(saveFacility, {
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
        <TextArea name="description" id="description" defaultValue={initialValues?.description} rows={4} required />
      </FormField>
      <FormField label="Sort order" htmlFor="sortOrder" hint="Lower numbers appear first.">
        <TextInput
          name="sortOrder"
          id="sortOrder"
          type="number"
          defaultValue={initialValues ? String(initialValues.sortOrder) : "0"}
        />
      </FormField>

      <div>
        <p className="mb-1.5 text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
          Image
        </p>
        <div className="flex flex-col gap-3">
          <CloudinaryUploadButton
            folder="facilities"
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
        <SubmitButton label={initialValues ? "Save Changes" : "Create Facility"} />
      </div>
    </form>
  );
}
