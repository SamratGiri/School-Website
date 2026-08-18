import Image from "next/image";
import type { ReactElement } from "react";

import { FadeIn } from "@/components/fade-in";
import type { GalleryImage } from "@/types/gallery";

interface GalleryGridProps {
  readonly images: readonly GalleryImage[];
}

export const GalleryGrid = ({ images }: GalleryGridProps): ReactElement => {
  return (
    <section aria-label="Photo gallery" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-30">
        {images.length === 0 ? (
          <p className="rounded-sm border border-hairline bg-editorial px-6 py-12 text-center text-body-lg text-ink-muted">
            New photos coming soon.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {images.map((item, index) => (
              <FadeIn
                key={item.image}
                delay={index * 0.05}
                amount={0.2}
                className={index === 0 ? "col-span-2 md:col-span-1" : undefined}
              >
                <div className="group relative aspect-square w-full overflow-hidden rounded-sm">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute top-3 left-3 rounded-full bg-navy px-3 py-1 text-label-caps font-semibold tracking-[0.1em] text-white uppercase">
                      {item.tag}
                    </span>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
