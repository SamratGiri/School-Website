import type { ReactElement } from "react";

import { FadeIn } from "@/components/fade-in";
import type { NamedTextItem } from "@/types/content";

interface ValuesGridProps {
  readonly heading: string;
  readonly items: readonly NamedTextItem[];
}

export const ValuesGrid = ({ heading, items }: ValuesGridProps): ReactElement => {
  return (
    <section aria-labelledby="values-heading" className="bg-editorial">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-30">
        <FadeIn>
          <h2
            id="values-heading"
            className="text-center text-headline-section font-bold tracking-[0.05em] text-navy uppercase"
          >
            {heading}
          </h2>
        </FadeIn>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.05} amount={0.2}>
              <div className="h-full rounded-xl border border-hairline bg-white p-6">
                <h3 className="text-headline-section font-bold text-navy">{item.title}</h3>
                <p className="mt-3 text-body-md text-ink-muted">{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
