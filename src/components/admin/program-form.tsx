"use client";

import { useActionState } from "react";

import { FormError } from "@/components/admin/form-error";
import { FormField, TextArea, TextInput } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { saveProgram } from "@/lib/actions/programs";
import type { ProgramActionState } from "@/lib/actions/programs";

interface ProgramFormProps {
  readonly initialValues?: {
    id: number;
    title: string;
    level: string;
    description: string;
    sortOrder: number;
  };
}

export function ProgramForm({ initialValues }: ProgramFormProps) {
  const [state, formAction] = useActionState<ProgramActionState, FormData>(saveProgram, {
    error: null,
  });

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {initialValues && <input type="hidden" name="id" value={initialValues.id} />}
      <FormError error={state.error} />

      <FormField label="Title" htmlFor="title">
        <TextInput name="title" id="title" defaultValue={initialValues?.title} required />
      </FormField>
      <FormField label="Level" htmlFor="level">
        <TextInput name="level" id="level" defaultValue={initialValues?.level} required />
      </FormField>
      <FormField label="Description" htmlFor="description">
        <TextArea name="description" id="description" defaultValue={initialValues?.description} rows={5} required />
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
        <SubmitButton label={initialValues ? "Save Changes" : "Create Program"} />
      </div>
    </form>
  );
}
