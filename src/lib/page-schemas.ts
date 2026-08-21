import type { PageSlug } from "@/types/content";

export interface TextFieldDef {
  readonly kind: "text";
  readonly key: string;
  readonly label: string;
}

export interface TextAreaFieldDef {
  readonly kind: "textarea";
  readonly key: string;
  readonly label: string;
  readonly rows?: number;
}

export interface ImageFieldDef {
  readonly kind: "image";
  readonly key: string;
  readonly label: string;
  readonly hint?: string;
}

export interface ObjectListFieldDef {
  readonly kind: "objectList";
  readonly key: string;
  readonly label: string;
  readonly itemLabel: string;
  readonly fields: readonly (TextFieldDef | TextAreaFieldDef)[];
}

export interface StringListFieldDef {
  readonly kind: "stringList";
  readonly key: string;
  readonly label: string;
}

export type PageFieldDef =
  | TextFieldDef
  | TextAreaFieldDef
  | ImageFieldDef
  | ObjectListFieldDef
  | StringListFieldDef;

const heroSlidesFields: readonly (TextFieldDef | TextAreaFieldDef)[] = [
  { kind: "text", key: "image", label: "Image URL" },
  { kind: "text", key: "alt", label: "Alt text" },
];

const namedTextFields: readonly (TextFieldDef | TextAreaFieldDef)[] = [
  { kind: "text", key: "title", label: "Title" },
  { kind: "textarea", key: "description", label: "Description", rows: 3 },
];

const approachFields: readonly (TextFieldDef | TextAreaFieldDef)[] = [
  { kind: "text", key: "title", label: "Title" },
  { kind: "textarea", key: "description", label: "Description", rows: 3 },
];

const stepFields: readonly (TextFieldDef | TextAreaFieldDef)[] = [
  { kind: "text", key: "title", label: "Step title" },
  { kind: "textarea", key: "description", label: "Description", rows: 3 },
];

export const pageFieldSchemas: Record<PageSlug, readonly PageFieldDef[]> = {
  home: [
    { kind: "text", key: "heroEyebrow", label: "Hero eyebrow" },
    { kind: "text", key: "heroHeading", label: "Hero heading" },
    { kind: "text", key: "heroTagline", label: "Hero tagline" },
    { kind: "textarea", key: "heroDescription", label: "Hero description", rows: 3 },
    { kind: "objectList", key: "heroSlides", label: "Hero slides", itemLabel: "Slide", fields: heroSlidesFields },
    { kind: "textarea", key: "missionQuote", label: "Mission quote", rows: 4 },
    { kind: "text", key: "missionAttribution", label: "Mission attribution" },
    { kind: "text", key: "missionAttributionRole", label: "Mission attribution role" },
    { kind: "image", key: "missionVideoImage", label: "Mission video image URL" },
    { kind: "text", key: "missionVideoImageAlt", label: "Mission video image alt" },
    { kind: "text", key: "missionCaption", label: "Mission image caption" },
    { kind: "text", key: "missionCaptionSubtitle", label: "Mission image caption subtitle" },
  ],
  about: [
    { kind: "textarea", key: "intro", label: "Intro", rows: 3 },
    { kind: "text", key: "storyHeading", label: "Story heading" },
    { kind: "stringList", key: "storyParagraphs", label: "Story paragraphs" },
    { kind: "image", key: "storyImage", label: "Story image URL" },
    { kind: "text", key: "storyImageAlt", label: "Story image alt" },
    { kind: "text", key: "valuesHeading", label: "Values heading" },
    { kind: "objectList", key: "values", label: "Values", itemLabel: "Value", fields: namedTextFields },
  ],
  academics: [
    { kind: "textarea", key: "intro", label: "Intro", rows: 3 },
    { kind: "text", key: "approachHeading", label: "Approach heading" },
    { kind: "objectList", key: "approach", label: "Approach items", itemLabel: "Item", fields: approachFields },
  ],
  admissions: [
    { kind: "textarea", key: "intro", label: "Intro", rows: 3 },
    { kind: "objectList", key: "steps", label: "Steps", itemLabel: "Step", fields: stepFields },
    { kind: "text", key: "requirementsHeading", label: "Requirements heading" },
    { kind: "stringList", key: "requirements", label: "Requirements" },
    { kind: "text", key: "ctaTitle", label: "CTA title" },
    { kind: "textarea", key: "ctaDescription", label: "CTA description", rows: 3 },
  ],
  contact: [
    { kind: "textarea", key: "intro", label: "Intro", rows: 3 },
  ],
};
