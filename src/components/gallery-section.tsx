import Image from "next/image";

import { FadeIn } from "@/components/fade-in";
import type { GalleryImage } from "@/types/gallery";

interface GallerySectionProps {
  readonly images: readonly GalleryImage[];
  readonly heading?: string;
}

export function GallerySection({ images, heading = "Life at Rapti Modern" }: GallerySectionProps) {
  return (
    <section aria-labelledby="gallery-heading" className="bg-gradient-to-b from-navy to-navy-deep">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-30">
        <FadeIn>
          <h2
            id="gallery-heading"
            className="mb-8 text-headline-section font-bold tracking-[0.05em] text-white uppercase md:mb-12"
          >
            {heading}
          </h2>
        </FadeIn>

        {images.length === 0 ? (
          <p className="rounded-sm border border-white/20 px-6 py-10 text-center text-body-lg text-white/70">
            New photos coming soon.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-1 md:grid-cols-3">
            {images.map((item, index) => (
              <FadeIn
                key={item.image}
                delay={index * 0.05}
                className={index === 0 ? "col-span-2 md:col-span-1" : undefined}
              >
                <div className="group relative aspect-square w-full cursor-pointer overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute top-3 left-3 rounded-full bg-navy px-3 py-1 text-label-caps font-semibold uppercase tracking-[0.1em] text-white">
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
}
