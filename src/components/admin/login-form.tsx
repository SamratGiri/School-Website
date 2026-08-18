"use client";

import { useActionState } from "react";

import { loginAdmin } from "@/lib/actions/auth";

import { FormError } from "@/components/admin/form-error";
import { FormField, TextInput } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";

const initialState = { error: null };

export function LoginForm() {
  const [state, formAction] = useActionState(loginAdmin, initialState);

  return (
    <form action={formAction} className="mt-6 flex flex-col gap-5">
      <FormError error={state.error} />
      <FormField label="Username" htmlFor="username">
        <TextInput name="username" id="username" required autoComplete="username" />
      </FormField>
      <FormField label="Password" htmlFor="password">
        <TextInput name="password" id="password" type="password" required autoComplete="current-password" />
      </FormField>
      <div>
        <SubmitButton label="Sign In" pendingLabel="Signing in…" />
      </div>
    </form>
  );
}
