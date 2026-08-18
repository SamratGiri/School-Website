interface FormErrorProps {
  readonly error: string | null;
}

export function FormError({ error }: FormErrorProps) {
  if (!error) return null;
  return (
    <p role="alert" className="rounded-sm border border-red/30 bg-red/5 px-4 py-3 text-body-md text-red">
      {error}
    </p>
  );
}
