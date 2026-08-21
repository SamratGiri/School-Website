import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/fade-in";
import type { AboutContent } from "@/types/content";

interface AboutPreviewSectionProps {
  readonly content: AboutContent;
}

export function AboutPreviewSection({ content }: AboutPreviewSectionProps) {
  return (
    <section aria-labelledby="about-preview-heading" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:gap-16 md:px-16 md:py-30">
        <FadeIn variant="scale">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl">
            <Image
              src={content.storyImage}
              alt={content.storyImageAlt}
              fill
              sizes="(min-width: 768px) 50vw, 90vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
            About Us
          </p>
          <h2
            id="about-preview-heading"
            className="mt-3 text-display-hero-mobile font-bold tracking-[-0.02em] text-navy md:text-headline-quote"
          >
            {content.storyHeading}
          </h2>
          <span aria-hidden="true" className="mt-5 block h-1 w-12 rounded-full bg-red" />
          <p className="mt-5 text-body-lg text-ink-muted">{content.intro}</p>
          <p className="mt-4 text-body-md text-ink-muted">{content.storyParagraphs[0]}</p>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-1 text-nav-link font-semibold text-red transition-colors hover:text-red-dark"
          >
            Read More About Us
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}