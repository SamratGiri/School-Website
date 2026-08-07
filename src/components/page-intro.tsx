import type { ReactElement } from "react";

interface PageIntroProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}

export const PageIntro = ({
  eyebrow,
  title,
  description,
}: PageIntroProps): ReactElement => {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
        <p className="flex items-center justify-center gap-3 text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-navy/40" />
          {eyebrow}
          <span aria-hidden="true" className="h-px w-6 bg-navy/40" />
        </p>
        <h1 className="mt-4 text-display-hero-mobile font-extrabold tracking-[-0.02em] text-ink">
          {title}
        </h1>
        <p className="mt-6 text-body-lg text-ink-muted">{description}</p>
      </div>
    </section>
  );
};
