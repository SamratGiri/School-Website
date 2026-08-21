import Link from "next/link";

import { FadeIn } from "@/components/fade-in";

interface CtaSectionProps {
  readonly title: string;
  readonly description: string;
}

export function CtaSection({ title, description }: CtaSectionProps) {
  return (
    <section aria-labelledby="cta-heading" className="bg-red">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center md:py-24">
        <FadeIn>
          <p className="text-label-caps font-semibold uppercase tracking-[0.1em] text-white/80">
            Begin Your Journey
          </p>
          <h2
            id="cta-heading"
            className="mt-4 text-display-hero-mobile font-bold tracking-[-0.02em] text-white md:text-headline-quote"
          >
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-body-lg text-white/80">{description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/admissions"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-8 text-nav-link font-semibold text-red shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-large"
            >
              Apply Now
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/80 px-8 text-nav-link font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-red"
            >
              Contact Admissions
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}