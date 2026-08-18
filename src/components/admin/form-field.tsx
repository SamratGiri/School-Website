import type { ReactNode } from "react";

interface FormFieldProps {
  readonly label: string;
  readonly htmlFor: string;
  readonly hint?: string;
  readonly children: ReactNode;
}

const inputClass =
  "w-full rounded-sm border border-hairline bg-white px-4 py-3 text-body-md text-ink outline-none transition-colors focus:border-navy";

export function FormField({ label, htmlFor, hint, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-body-md text-ink-muted">{hint}</p>}
    </div>
  );
}

export function TextInput({
  name,
  id,
  defaultValue,
  type = "text",
  required = false,
  placeholder,
  autoComplete,
  onChange,
}: {
  name: string;
  id?: string;
  defaultValue?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <input
      type={type}
      name={name}
      id={id ?? name}
      defaultValue={defaultValue}
      required={required}
      placeholder={placeholder}
      autoComplete={autoComplete}
      onChange={onChange}
      className={inputClass}
    />
  );
}

export function TextArea({
  name,
  id,
  defaultValue,
  rows = 4,
  required = false,
  placeholder,
  onChange,
}: {
  name: string;
  id?: string;
  defaultValue?: string;
  rows?: number;
  required?: boolean;
  placeholder?: string;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  return (
    <textarea
      name={name}
      id={id ?? name}
      defaultValue={defaultValue}
      rows={rows}
      required={required}
      placeholder={placeholder}
      onChange={onChange}
      className={inputClass}
    />
  );
}
