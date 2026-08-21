"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { FadeIn } from "@/components/fade-in";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import type { GalleryImage } from "@/types/gallery";

interface GalleryGridProps {
  readonly images: readonly GalleryImage[];
}

export function GalleryGrid({ images }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const goTo = useCallback(
    (index: number) => {
      if (images.length === 0) return;
      setActiveIndex(((index % images.length) + images.length) % images.length);
    },
    [images.length]
  );

  // Keyboard navigation while the lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") goTo(activeIndex - 1);
      if (event.key === "ArrowRight") goTo(activeIndex + 1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, goTo]);

  if (images.length === 0) {
    return (
      <section aria-label="Photo gallery" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-30">
          <p className="rounded-lg border border-hairline bg-editorial px-6 py-12 text-center text-body-lg text-ink-muted">
            New photos coming soon.
          </p>
        </div>
      </section>
    );
  }

  const active = activeIndex === null ? null : images[activeIndex];

  return (
    <section aria-label="Photo gallery" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-30">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {images.map((item, index) => (
            <FadeIn
              key={item.image}
              delay={index * 0.05}
              amount={0.2}
              className={index === 0 ? "col-span-2 md:col-span-1" : undefined}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open photo: ${item.alt}`}
                className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-red"
              >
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
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          className="fixed inset-0 z-50 flex flex-col bg-navy-deep/95"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white">
            <p className="text-body-md text-white/80">
              {activeIndex !== null ? activeIndex + 1 : ""} / {images.length}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/30 text-white transition-colors hover:bg-white hover:text-navy"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-4" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => goTo(activeIndex! - 1)}
              aria-label="Previous photo"
              className="absolute left-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-navy/40 text-white transition-colors hover:bg-white hover:text-navy md:left-6"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <div className="relative h-full max-h-[70vh] w-full max-w-4xl">
              <Image
                src={active.image}
                alt={active.alt}
                fill
                sizes="(min-width: 768px) 896px, 90vw"
                className="object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => goTo(activeIndex! + 1)}
              aria-label="Next photo"
              className="absolute right-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-navy/40 text-white transition-colors hover:bg-white hover:text-navy md:right-6"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>

          <p className="px-5 pb-5 text-center text-body-md text-white/80">{active.alt}</p>
        </div>
      )}
    </section>
  );
}