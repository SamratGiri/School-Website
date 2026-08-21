/** Formats a DB timestamp to a localized date, tolerating both Date objects and strings. */
export function formatDate(value: Date | string | null | undefined): string {
  const date = toDate(value);
  return date ? date.toLocaleDateString() : "";
}

/** Formats a DB timestamp to a localized date + time, tolerating both Date objects and strings. */
export function formatDateTime(value: Date | string | null | undefined): string {
  const date = toDate(value);
  return date ? date.toLocaleString() : "";
}

function toDate(value: Date | string | null | undefined): Date | null {
  if (value == null || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
