import type { ReactElement } from "react";

import { FacilityRow } from "@/components/facility-row";
import { facilities } from "@/lib/site-content";

export const FacilitiesShowcase = (): ReactElement => {
  return (
    <section aria-label="Campus facilities" className="bg-editorial">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 py-16 md:gap-24 md:px-16 md:py-30">
        {facilities.map((facility, index) => (
          <FacilityRow
            key={facility.title}
            facility={facility}
            imageOnLeft={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
};
