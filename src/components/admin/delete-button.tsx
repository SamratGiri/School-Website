"use client";

import { useFormStatus } from "react-dom";

interface DeleteButtonProps {
  readonly label?: string;
}

export function DeleteButton({ label = "Delete" }: DeleteButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-red px-4 py-2 text-nav-link font-medium text-red transition-colors hover:bg-red hover:text-white disabled:opacity-60"
    >
      {pending ? "Deleting…" : label}
    </button>
  );
}
