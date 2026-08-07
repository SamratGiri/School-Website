import Image from "next/image";
import type { ReactElement } from "react";

import { FadeIn } from "@/components/fade-in";
import type { FacilityItem } from "@/types/facility";

interface FacilityRowProps {
  readonly facility: FacilityItem;
  readonly imageOnLeft: boolean;
}

export const FacilityRow = ({
  facility,
  imageOnLeft,
}: FacilityRowProps): ReactElement => {
  const image = (
    <div className="relative aspect-4/3 w-full overflow-hidden rounded-sm">
      <Image
        src={facility.image}
        alt={facility.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  );

  const text = (
    <div>
      <h2 className="text-headline-section font-bold text-navy">
        {facility.title}
      </h2>
      <p className="mt-3 text-body-md text-ink-muted">
        {facility.description}
      </p>
    </div>
  );

  return (
    <FadeIn
      amount={0.3}
      className="grid items-center gap-8 md:grid-cols-2 md:gap-16"
    >
      {imageOnLeft ? (
        <>
          {image}
          {text}
        </>
      ) : (
        <>
          {text}
          {image}
        </>
      )}
    </FadeIn>
  );
};
