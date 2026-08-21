"use client";

import { useActionState, useState } from "react";

import { CloudinaryUploadButton } from "@/components/admin/cloudinary-upload-button";
import { FormError } from "@/components/admin/form-error";
import { FormField, TextArea, TextInput } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { saveNewsItem } from "@/lib/actions/news";
import type { NewsActionState } from "@/lib/actions/news";

interface NewsFormProps {
  readonly initialValues?: {
    id: number;
    title: string;
    excerpt: string;
    body: string;
    category: string;
    imagePublicId: string | null;
    imageUrl: string | null;
    publishedAt: Date;
  };
}

function toDateInput(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function NewsForm({ initialValues }: NewsFormProps) {
  const [state, formAction] = useActionState<NewsActionState, FormData>(saveNewsItem, {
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
      <FormField label="Excerpt" htmlFor="excerpt">
        <TextArea name="excerpt" id="excerpt" defaultValue={initialValues?.excerpt} rows={3} required />
      </FormField>
      <FormField label="Category" htmlFor="category">
        <select
          name="category"
          id="category"
          defaultValue={initialValues?.category ?? "Notice"}
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-body-md text-ink outline-none focus:border-blue"
        >
          {["Sports", "Academic", "Events", "Notice"].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label="Body" htmlFor="body">
        <TextArea name="body" id="body" defaultValue={initialValues?.body} rows={10} required />
      </FormField>
      <FormField label="Publish date" htmlFor="publishedAt">
        <TextInput
          name="publishedAt"
          id="publishedAt"
          type="date"
          defaultValue={initialValues ? toDateInput(initialValues.publishedAt) : undefined}
          required
        />
      </FormField>

      <div>
        <p className="mb-1.5 text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
          Image
        </p>
        <div className="flex flex-col gap-3">
          <CloudinaryUploadButton
            folder="news"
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
        <SubmitButton label={initialValues ? "Save Changes" : "Create News Item"} />
      </div>
    </form>
  );
}
