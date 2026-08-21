export interface NamedTextItem {
  readonly title: string;
  readonly description: string;
}

export interface HeroSlide {
  readonly image: string;
  readonly alt: string;
}

export interface HomeContent {
  readonly heroEyebrow: string;
  readonly heroHeading: string;
  readonly heroTagline: string;
  readonly heroDescription: string;
  readonly heroSlides: readonly HeroSlide[];
  readonly missionQuote: string;
  readonly missionAttribution: string;
  readonly missionAttributionRole: string;
  readonly missionVideoImage: string;
  readonly missionVideoImageAlt: string;
  readonly missionCaption: string;
  readonly missionCaptionSubtitle: string;
}

export interface AboutContent {
  readonly intro: string;
  readonly storyHeading: string;
  readonly storyParagraphs: readonly string[];
  readonly storyImage: string;
  readonly storyImageAlt: string;
  readonly valuesHeading: string;
  readonly values: readonly NamedTextItem[];
}

export interface AcademicsContent {
  readonly intro: string;
  readonly approachHeading: string;
  readonly approach: readonly NamedTextItem[];
}

export interface AdmissionsContent {
  readonly intro: string;
  readonly steps: readonly NamedTextItem[];
  readonly requirementsHeading: string;
  readonly requirements: readonly string[];
  readonly ctaTitle: string;
  readonly ctaDescription: string;
}

export interface ContactContent {
  readonly intro: string;
}

export type PageContent =
  | HomeContent
  | AboutContent
  | AcademicsContent
  | AdmissionsContent
  | ContactContent;

export type PageSlug = "home" | "about" | "academics" | "admissions" | "contact";
