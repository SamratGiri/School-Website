import Image from "next/image";

import { FadeIn } from "@/components/fade-in";
import { QuoteMarkIcon } from "@/components/icons";
import type { SiteSettings } from "@/lib/site-settings";

interface PrincipalMessageProps {
  readonly settings: SiteSettings;
}

export function PrincipalMessage({ settings }: PrincipalMessageProps) {
  return (
    <section aria-labelledby="principal-heading" className="bg-editorial">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:gap-16 md:px-16 md:py-24">
        <FadeIn variant="scale" amount={0.6}>
          <div className="relative mx-auto aspect-4/5 w-full max-w-sm overflow-hidden rounded-xl shadow-card">
            <Image
              src="https://picsum.photos/seed/rapti-principal/900/1100"
              alt="Principal of Rapti Modern Academy"
              fill
              sizes="(min-width: 768px) 400px, 90vw"
              className="object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <QuoteMarkIcon className="h-12 w-16 text-red/20" aria-hidden="true" />
          <blockquote className="mt-4">
            <p className="text-headline-quote font-normal text-ink font-serif">
              Our mission is to nurture confident, curious learners who lead with integrity, think
              with rigor, and engage thoughtfully with the wider world.
            </p>
            <footer className="mt-6">
              <cite className="not-italic">
                <span className="block text-headline-section font-bold text-navy">Principal</span>
                <span className="block text-body-md text-ink-muted">
                  Rapti Modern Academy, {settings.school.name}
                </span>
              </cite>
            </footer>
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}