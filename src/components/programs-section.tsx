import Link from "next/link";

import { FadeIn } from "@/components/fade-in";
import { getPublicProgramsList } from "@/lib/public-data";

export async function ProgramsSection() {
  const programs = await getPublicProgramsList();
  const plusTwoPrograms = programs.filter((p) => p.title.includes("+2") || p.title.includes("Higher Secondary"));

  return (
    <section aria-labelledby="programs-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-24">
        <FadeIn>
          <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
            Our Programs
          </p>
          <h2
            id="programs-heading"
            className="mt-3 text-display-hero-mobile font-bold tracking-[-0.02em] text-navy md:text-headline-quote"
          >
            Choose Your Path
          </h2>
          <p className="mt-4 max-w-2xl text-body-lg text-ink-muted">
            Rapti Modern Academy offers specialized higher secondary programs designed to prepare
            students for university and beyond.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {plusTwoPrograms.length > 0 ? (
            plusTwoPrograms.map((program, index) => (
              <FadeIn key={program.title} delay={index * 0.1}>
                <div className="group rounded-xl border border-hairline bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-large md:p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-soft text-blue transition-colors group-hover:bg-red group-hover:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-7 w-7"
                      aria-hidden="true"
                    >
                      <path d="M22 9 12 4 2 9l10 5 10-5Z" />
                      <path d="M6 11v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
                      <path d="M22 9v6" />
                    </svg>
                  </div>
                  <h3 className="mt-6 text-headline-section font-bold text-navy">
                    {program.title}
                  </h3>
                  <p className="mt-1 text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                    {program.level}
                  </p>
                  <p className="mt-3 text-body-md text-ink-muted">{program.description}</p>
                  <Link
                    href="/academics"
                    className="mt-6 inline-flex items-center gap-1 text-nav-link font-semibold text-red transition-colors hover:text-red-dark"
                  >
                    Learn More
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
                </div>
              </FadeIn>
            ))
          ) : (
            <>
              <FadeIn>
                <div className="group rounded-xl border border-hairline bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-large md:p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-soft text-blue transition-colors group-hover:bg-red group-hover:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-7 w-7"
                      aria-hidden="true"
                    >
                      <path d="M22 9 12 4 2 9l10 5 10-5Z" />
                      <path d="M6 11v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
                      <path d="M22 9v6" />
                    </svg>
                  </div>
                  <h3 className="mt-6 text-headline-section font-bold text-navy">+2 Science</h3>
                  <p className="mt-1 text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                    Grades 11 &ndash; 12
                  </p>
                  <p className="mt-3 text-body-md text-ink-muted">
                    A rigorous program in physics, chemistry, and biology with mathematics, preparing
                    students for medical, engineering, and pure science careers.
                  </p>
                  <Link
                    href="/academics"
                    className="mt-6 inline-flex items-center gap-1 text-nav-link font-semibold text-red transition-colors hover:text-red-dark"
                  >
                    Learn More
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
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div className="group rounded-xl border border-hairline bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-large md:p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-soft text-blue transition-colors group-hover:bg-red group-hover:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-7 w-7"
                      aria-hidden="true"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
                    </svg>
                  </div>
                  <h3 className="mt-6 text-headline-section font-bold text-navy">+2 Management</h3>
                  <p className="mt-1 text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                    Grades 11 &ndash; 12
                  </p>
                  <p className="mt-3 text-body-md text-ink-muted">
                    A comprehensive program covering accounting, business studies, and economics,
                    building the foundation for careers in business, finance, and administration.
                  </p>
                  <Link
                    href="/academics"
                    className="mt-6 inline-flex items-center gap-1 text-nav-link font-semibold text-red transition-colors hover:text-red-dark"
                  >
                    Learn More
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
                </div>
              </FadeIn>
            </>
          )}
        </div>
      </div>
    </section>
  );
}