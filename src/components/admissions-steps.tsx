import type { ReactElement } from "react";

import { FadeIn } from "@/components/fade-in";
import type { NamedTextItem } from "@/types/content";

interface AdmissionsStepsProps {
  readonly heading: string;
  readonly steps: readonly NamedTextItem[];
}

export const AdmissionsSteps = ({ heading, steps }: AdmissionsStepsProps): ReactElement => {
  return (
    <section aria-labelledby="steps-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-30">
        <FadeIn>
          <h2
            id="steps-heading"
            className="text-headline-section font-bold tracking-[0.05em] text-navy uppercase"
          >
            {heading}
          </h2>
        </FadeIn>

        <ol className="mt-10 grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => (
            <FadeIn key={step.title} delay={index * 0.05} amount={0.2}>
              <li className="flex h-full gap-5 rounded-sm border border-hairline bg-white p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy text-label-caps font-semibold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-headline-section font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-body-md text-ink-muted">{step.description}</p>
                </div>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
};
