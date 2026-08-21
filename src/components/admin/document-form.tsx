"use client";

import { useActionState } from "react";

import { FormError } from "@/components/admin/form-error";
import { FormField, TextArea, TextInput } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { saveDocumentItem } from "@/lib/actions/documents";
import type { DocumentActionState } from "@/lib/actions/documents";

interface DocumentFormProps {
  readonly initialValues?: {
    id: number;
    title: string;
    category: string;
    description: string | null;
    fileUrl: string;
    filePublicId: string | null;
    sortOrder: number;
  };
}

const CATEGORIES = ["Form", "Policy", "Brochure", "Calendar", "Other"];

export function DocumentForm({ initialValues }: DocumentFormProps) {
  const [state, formAction] = useActionState<DocumentActionState, FormData>(saveDocumentItem, {
    error: null,
  });

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {initialValues && <input type="hidden" name="id" value={initialValues.id} />}
      <FormError error={state.error} />

      <FormField label="Title" htmlFor="title">
        <TextInput name="title" id="title" defaultValue={initialValues?.title} required />
      </FormField>
      <FormField label="Category" htmlFor="category">
        <select
          name="category"
          id="category"
          defaultValue={initialValues?.category ?? "Form"}
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-body-md text-ink outline-none focus:border-blue"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Description" htmlFor="description">
        <TextArea name="description" id="description" defaultValue={initialValues?.description ?? ""} rows={3} />
      </FormField>
      <FormField label="File URL" htmlFor="fileUrl" hint="Link to the uploaded PDF or document.">
        <TextInput name="fileUrl" id="fileUrl" type="url" defaultValue={initialValues?.fileUrl} required placeholder="https://…/admission-form.pdf" />
      </FormField>
      <FormField label="Sort order" htmlFor="sortOrder" hint="Lower numbers appear first.">
        <TextInput name="sortOrder" id="sortOrder" type="number" defaultValue={String(initialValues?.sortOrder ?? 0)} />
      </FormField>

      <div>
        <SubmitButton label={initialValues ? "Save Changes" : "Create Document"} />
      </div>
    </form>
  );
}