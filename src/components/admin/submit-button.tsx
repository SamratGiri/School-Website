"use client";

import { useFormStatus } from "react-dom";

interface SubmitButtonProps {
  readonly label: string;
  readonly pendingLabel?: string;
}

export function SubmitButton({ label, pendingLabel = "Saving…" }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-navy px-5 py-3 text-nav-link font-medium text-white transition-colors hover:bg-navy-deep disabled:opacity-60"
    >
      {pending ? pendingLabel : label}
    </button>
  );
}
