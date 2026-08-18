import type { ReactElement } from "react";

import { FadeIn } from "@/components/fade-in";

interface AdmissionsRequirementsProps {
  readonly requirementsHeading: string;
  readonly requirements: readonly string[];
  readonly ctaTitle: string;
  readonly ctaDescription: string;
  readonly contactEmail: string;
}

export const AdmissionsRequirements = ({
  requirementsHeading,
  requirements,
  ctaTitle,
  ctaDescription,
  contactEmail,
}: AdmissionsRequirementsProps): ReactElement => {
  return (
    <section aria-labelledby="requirements-heading" className="bg-editorial">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-16 md:py-30">
        <FadeIn amount={0.3}>
          <h2
            id="requirements-heading"
            className="text-headline-section font-bold tracking-[0.05em] text-navy uppercase"
          >
            {requirementsHeading}
          </h2>
          <ul className="mt-6 flex flex-col gap-3">
            {requirements.map((item) => (
              <li key={item} className="flex items-start gap-3 text-body-md text-ink-muted">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-red" />
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={0.15} amount={0.3}>
          <div className="flex h-full flex-col justify-between gap-8 rounded-sm bg-navy p-8 text-white">
            <div>
              <h3 className="text-headline-section font-bold">{ctaTitle}</h3>
              <p className="mt-3 text-body-md text-white/80">{ctaDescription}</p>
            </div>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex w-fit items-center justify-center rounded-sm border-2 border-white px-6 py-3 text-nav-link font-medium text-white transition-colors hover:bg-white hover:text-navy"
            >
              Contact the Admissions Office
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
