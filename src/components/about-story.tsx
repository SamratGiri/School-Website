import Image from "next/image";
import type { ReactElement } from "react";

import { FadeIn } from "@/components/fade-in";
import type { AboutContent } from "@/types/content";

interface AboutStoryProps {
  readonly story: Pick<AboutContent, "storyHeading" | "storyParagraphs" | "storyImage" | "storyImageAlt">;
}

export const AboutStory = ({ story }: AboutStoryProps): ReactElement => {
  return (
    <section aria-labelledby="about-story-heading" className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-16 md:py-30">
        <FadeIn amount={0.3}>
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-sm">
            <Image
              src={story.storyImage}
              alt={story.storyImageAlt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.15} amount={0.3}>
          <h2 id="about-story-heading" className="text-headline-section font-bold text-navy">
            {story.storyHeading}
          </h2>
          {story.storyParagraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-body-md text-ink-muted">
              {paragraph}
            </p>
          ))}
        </FadeIn>
      </div>
    </section>
  );
};
