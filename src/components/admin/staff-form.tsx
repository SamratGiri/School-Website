"use client";

import { useActionState, useState } from "react";

import { CloudinaryUploadButton } from "@/components/admin/cloudinary-upload-button";
import { FormError } from "@/components/admin/form-error";
import { FormField, TextInput } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { saveStaffItem } from "@/lib/actions/staff";
import type { StaffActionState } from "@/lib/actions/staff";

interface StaffFormProps {
  readonly initialValues?: {
    id: number;
    name: string;
    position: string;
    department: string;
    email: string | null;
    phone: string | null;
    imagePublicId: string | null;
    imageUrl: string | null;
    sortOrder: number;
  };
}

const DEPARTMENTS = ["Administration", "Science", "Management", "Staff"];

export function StaffForm({ initialValues }: StaffFormProps) {
  const [state, formAction] = useActionState<StaffActionState, FormData>(saveStaffItem, {
    error: null,
  });
  const [imagePublicId, setImagePublicId] = useState(initialValues?.imagePublicId ?? "");
  const [imageUrl, setImageUrl] = useState(initialValues?.imageUrl ?? "");

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {initialValues && <input type="hidden" name="id" value={initialValues.id} />}
      <input type="hidden" name="imagePublicId" value={imagePublicId} />
      <FormError error={state.error} />

      <FormField label="Name" htmlFor="name">
        <TextInput name="name" id="name" defaultValue={initialValues?.name} required />
      </FormField>
      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Position" htmlFor="position">
          <TextInput name="position" id="position" defaultValue={initialValues?.position} required />
        </FormField>
        <FormField label="Department" htmlFor="department">
          <select
            name="department"
            id="department"
            defaultValue={initialValues?.department ?? "Administration"}
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-body-md text-ink outline-none focus:border-blue"
          >
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </FormField>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Email" htmlFor="email">
          <TextInput name="email" id="email" type="email" defaultValue={initialValues?.email ?? ""} />
        </FormField>
        <FormField label="Phone" htmlFor="phone">
          <TextInput name="phone" id="phone" defaultValue={initialValues?.phone ?? ""} />
        </FormField>
      </div>
      <FormField label="Sort order" htmlFor="sortOrder" hint="Lower numbers appear first.">
        <TextInput name="sortOrder" id="sortOrder" type="number" defaultValue={String(initialValues?.sortOrder ?? 0)} />
      </FormField>

      <div>
        <p className="mb-1.5 text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
          Photo
        </p>
        <div className="flex flex-col gap-3">
          <CloudinaryUploadButton
            folder="staff"
            multiple={false}
            onUploaded={(info) => {
              setImagePublicId(info.publicId);
              setImageUrl(info.secureUrl);
            }}
          >
            Upload Photo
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
        <SubmitButton label={initialValues ? "Save Changes" : "Create Staff Member"} />
      </div>
    </form>
  );
}