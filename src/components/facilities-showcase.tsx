import type { ReactElement } from "react";

import { FacilityRow } from "@/components/facility-row";
import { getFacilitiesList } from "@/lib/queries";
import { facilities as staticDefaults } from "@/lib/site-content";
import type { FacilityItem } from "@/types/facility";

function fallbackImage(): string {
  const defaults = [...staticDefaults];
  const i = Math.floor(Math.random() * defaults.length);
  return defaults[i].image;
}

function fallbackAlt(title: string): string {
  return `Photo of the ${title.toLowerCase()} at Rapti Modern Academy`;
}

export async function FacilitiesShowcase(): Promise<ReactElement> {
  const dbItems = await getFacilitiesList();

  let items: FacilityItem[];
  if (dbItems.length > 0) {
    items = dbItems.map((row) => ({
      title: row.title,
      description: row.description,
      image: row.imageUrl || fallbackImage(),
      alt: fallbackAlt(row.title),
    }));
  } else {
    items = [...staticDefaults];
  }

  return (
    <section aria-label="Campus facilities" className="bg-editorial">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-5 py-16 md:gap-24 md:px-16 md:py-30">
        {items.map((facility, index) => (
          <FacilityRow
            key={facility.title}
            facility={facility}
            imageOnLeft={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}
