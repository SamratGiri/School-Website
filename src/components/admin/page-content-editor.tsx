"use client";

import { useState } from "react";

import { FormError } from "@/components/admin/form-error";
import { FormField, TextArea, TextInput } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import type { PageActionState } from "@/lib/actions/pages";
import type { PageFieldDef } from "@/lib/page-schemas";
import { pageFieldSchemas } from "@/lib/page-schemas";
import type { PageSlug } from "@/types/content";

interface PageContentEditorProps {
  readonly slug: PageSlug;
  readonly initialTitle: string;
  readonly initialContent: Record<string, unknown>;
  readonly action: (
    state: PageActionState,
    formData: FormData
  ) => Promise<PageActionState>;
}

function isTextDef(field: PageFieldDef) {
  return field.kind === "text";
}

function isTextAreaDef(field: PageFieldDef) {
  return field.kind === "textarea";
}

function isImageDef(field: PageFieldDef) {
  return field.kind === "image";
}

function isObjectListDef(field: PageFieldDef) {
  return field.kind === "objectList";
}

function isStringListDef(field: PageFieldDef) {
  return field.kind === "stringList";
}

function readString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function readStringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function readObjectList(value: unknown): Record<string, string>[] {
  return Array.isArray(value)
    ? value.filter((item): item is Record<string, string> => typeof item === "object" && item !== null)
    : [];
}

export function PageContentEditor({
  slug,
  initialTitle,
  initialContent,
  action,
}: PageContentEditorProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState<Record<string, unknown>>(initialContent);
  const [error, setError] = useState<string | null>(null);
  const fields = pageFieldSchemas[slug];

  const setField = (key: string, value: unknown) => {
    setContent((prev) => ({ ...prev, [key]: value }));
  };

  const buildFormData = (formData: FormData): void => {
    formData.set("slug", slug);
    formData.set("title", title);
    formData.set("content", JSON.stringify(content));
  };

  return (
    <form
      action={async (formData) => {
        buildFormData(formData);
        const result = await action({ error: null }, formData);
        setError(result.error);
      }}
      className="flex flex-col gap-6"
    >
      <FormError error={error} />
      <FormField label="Page title" htmlFor="page-title">
        <TextInput name="title" id="page-title" defaultValue={title} onChange={(event) => setTitle(event.target.value)} required />
      </FormField>

      {fields.map((field) => {
        if (isTextDef(field)) {
          return (
            <FormField key={field.key} label={field.label} htmlFor={field.key}>
              <TextInput
                name={field.key}
                id={field.key}
                defaultValue={readString(content[field.key])}
                onChange={(event) => setField(field.key, event.target.value)}
              />
            </FormField>
          );
        }

        if (isTextAreaDef(field)) {
          return (
            <FormField key={field.key} label={field.label} htmlFor={field.key}>
              <TextArea
                name={field.key}
                id={field.key}
                defaultValue={readString(content[field.key])}
                rows={field.rows}
                onChange={(event) => setField(field.key, event.target.value)}
              />
            </FormField>
          );
        }

        if (isImageDef(field)) {
          return (
            <FormField key={field.key} label={field.label} htmlFor={field.key} hint={field.hint ?? "Paste an image URL (Cloudinary or other)."}>
              <TextInput
                name={field.key}
                id={field.key}
                defaultValue={readString(content[field.key])}
                onChange={(event) => setField(field.key, event.target.value)}
              />
            </FormField>
          );
        }

        if (isStringListDef(field)) {
          return (
            <StringListField
              key={field.key}
              field={field}
              values={readStringList(content[field.key])}
              onChange={(values) => setField(field.key, values)}
            />
          );
        }

        if (isObjectListDef(field)) {
          return (
            <ObjectListField
              key={field.key}
              field={field}
              values={readObjectList(content[field.key])}
              onChange={(values) => setField(field.key, values)}
            />
          );
        }

        return null;
      })}

      <div>
        <SubmitButton label="Save Page" />
      </div>
    </form>
  );
}

function StringListField({
  field,
  values,
  onChange,
}: {
  field: Extract<PageFieldDef, { kind: "stringList" }>;
  values: string[];
  onChange: (values: string[]) => void;
}) {
  const updateItem = (index: number, value: string) => {
    const next = [...values];
    next[index] = value;
    onChange(next);
  };

  const removeItem = (index: number) => {
    onChange(values.filter((_, i) => i !== index));
  };

  return (
    <div>
      <p className="mb-1.5 text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">{field.label}</p>
      <div className="flex flex-col gap-3">
        {values.map((value, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              value={value}
              onChange={(event) => updateItem(index, event.target.value)}
              className="w-full rounded-sm border border-hairline bg-white px-4 py-3 text-body-md text-ink outline-none transition-colors focus:border-navy"
            />
            <button
              type="button"
              onClick={() => removeItem(index)}
              className="shrink-0 cursor-pointer rounded-sm border border-hairline px-3 py-3 text-body-md text-ink-muted transition-colors hover:bg-editorial"
              aria-label={`Remove ${field.label} item ${index + 1}`}
            >
              &times;
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...values, ""])}
          className="inline-flex w-fit cursor-pointer items-center rounded-sm border border-navy px-4 py-2 text-nav-link font-medium text-navy transition-colors hover:bg-navy hover:text-white"
        >
          + Add {field.label.toLowerCase().replace(/s$/, "")}
        </button>
      </div>
    </div>
  );
}

function ObjectListField({
  field,
  values,
  onChange,
}: {
  field: Extract<PageFieldDef, { kind: "objectList" }>;
  values: Record<string, string>[];
  onChange: (values: Record<string, string>[]) => void;
}) {
  const updateItem = (index: number, key: string, value: string) => {
    const next = [...values];
    next[index] = { ...next[index], [key]: value };
    onChange(next);
  };

  const removeItem = (index: number) => {
    onChange(values.filter((_, i) => i !== index));
  };

  return (
    <div>
      <p className="mb-1.5 text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">{field.label}</p>
      <div className="flex flex-col gap-4">
        {values.map((item, index) => (
          <div key={index} className="rounded-sm border border-hairline bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-label-caps font-semibold tracking-[0.1em] text-ink-muted uppercase">
                {field.itemLabel} {index + 1}
              </p>
              <button
                type="button"
                onClick={() => removeItem(index)}
                className="cursor-pointer rounded-sm border border-hairline px-3 py-1 text-body-md text-ink-muted transition-colors hover:bg-editorial"
                aria-label={`Remove ${field.itemLabel} ${index + 1}`}
              >
                Remove
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {field.fields.map((subField) => (
                <FormField key={subField.key} label={subField.label} htmlFor={`${field.key}-${index}-${subField.key}`}>
                  {subField.kind === "textarea" ? (
                    <TextArea
                      name={`${field.key}.${index}.${subField.key}`}
                      id={`${field.key}-${index}-${subField.key}`}
                      defaultValue={readString(item[subField.key])}
                      rows={subField.rows}
                      onChange={(event) => updateItem(index, subField.key, event.target.value)}
                    />
                  ) : (
                    <TextInput
                      name={`${field.key}.${index}.${subField.key}`}
                      id={`${field.key}-${index}-${subField.key}`}
                      defaultValue={readString(item[subField.key])}
                      onChange={(event) => updateItem(index, subField.key, event.target.value)}
                    />
                  )}
                </FormField>
              ))}
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...values, {}])}
          className="inline-flex w-fit cursor-pointer items-center rounded-sm border border-navy px-4 py-2 text-nav-link font-medium text-navy transition-colors hover:bg-navy hover:text-white"
        >
          + Add {field.itemLabel.toLowerCase()}
        </button>
      </div>
    </div>
  );
}
