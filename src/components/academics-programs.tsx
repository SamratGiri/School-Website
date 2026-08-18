import type { ReactElement } from "react";

import { FadeIn } from "@/components/fade-in";

interface ProgramRow {
  title: string;
  level: string;
  description: string;
}

interface AcademicsProgramsProps {
  readonly programs: readonly ProgramRow[];
}

export const AcademicsPrograms = ({ programs }: AcademicsProgramsProps): ReactElement => {
  return (
    <section aria-labelledby="programs-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-30">
        <FadeIn>
          <h2
            id="programs-heading"
            className="text-headline-section font-bold tracking-[0.05em] text-navy uppercase"
          >
            Programs &amp; Levels
          </h2>
        </FadeIn>

        <div className="mt-10 divide-y divide-hairline border-y border-hairline">
          {programs.map((program, index) => (
            <FadeIn key={program.title} delay={index * 0.05} amount={0.2}>
              <div className="grid gap-2 py-6 md:grid-cols-[220px_1fr] md:gap-10">
                <div>
                  <h3 className="text-headline-section font-bold text-navy">{program.title}</h3>
                  <p className="mt-1 text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                    {program.level}
                  </p>
                </div>
                <p className="text-body-md text-ink-muted md:pt-1.5">{program.description}</p>
              </div>
            </FadeIn>
          ))}
          {programs.length === 0 && (
            <p className="py-6 text-body-md text-ink-muted">No programs listed yet.</p>
          )}
        </div>
      </div>
    </section>
  );
};
