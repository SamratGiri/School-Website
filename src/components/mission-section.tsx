import Image from "next/image";

import { FadeIn } from "@/components/fade-in";
import { PlayIcon, QuoteMarkIcon } from "@/components/icons";
import { missionQuote } from "@/lib/site-content";

export function MissionSection() {
  return (
    <section aria-labelledby="mission-heading" className="bg-editorial">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:gap-16 md:px-16 md:py-30">
        <div className="relative">
          <FadeIn variant="scale" amount={0.6}>
            <QuoteMarkIcon className="absolute -top-6 -left-2 h-16 w-20 text-navy/10" />
          </FadeIn>
          <h2 id="mission-heading" className="sr-only">
            Our Mission
          </h2>
          <FadeIn delay={0.15}>
            <blockquote className="relative border-l-2 border-red pl-6">
              <p className="text-headline-quote font-normal text-ink font-serif">
                {missionQuote.quote}
              </p>
              <footer className="mt-4 text-body-md text-ink-muted">
                <cite className="not-italic">
                  {missionQuote.attribution}, {missionQuote.attributionRole}
                </cite>
              </footer>
            </blockquote>
          </FadeIn>
        </div>

        <FadeIn variant="scale" delay={0.3}>
          <div className="group relative aspect-4/5 w-full max-w-md overflow-hidden rounded-sm md:ml-auto">
            <Image
              src={missionQuote.videoImage}
              alt={missionQuote.videoImageAlt}
              fill
              sizes="(min-width: 768px) 420px, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-navy/40 backdrop-blur-[2px] transition-opacity group-hover:bg-navy/50" />
            <button
              type="button"
              aria-label="Play video introduction"
              className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-navy transition-colors hover:bg-white"
            >
              <PlayIcon className="h-6 w-6 translate-x-0.5" />
            </button>
            <div className="absolute bottom-0 left-0 px-6 py-5 text-white">
              <p className="text-headline-section font-bold">
                {missionQuote.caption}
              </p>
              <p className="text-body-md text-white/80">
                {missionQuote.captionSubtitle}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
