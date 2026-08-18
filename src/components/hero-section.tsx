"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import type { HeroSlide } from "@/types/content";

interface HeroSectionProps {
  readonly eyebrow: string;
  readonly heading: string;
  readonly slides: readonly HeroSlide[];
}

export function HeroSection({ eyebrow, heading, slides }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const slideCount = slides.length;

  const goToSlide = (index: number) => {
    setActiveSlide(((index % slideCount) + slideCount) % slideCount);
  };

  return (
    <section
      aria-label="Highlights"
      className="relative h-[560px] w-full overflow-hidden bg-gradient-to-b from-navy-deep via-navy-deep to-navy md:h-[720px]"
    >
      {slides.map((slide, index) => (
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          priority={index === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-700 ${
            index === activeSlide ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-navy-deep/40" />

      <div className="relative flex h-full flex-col items-center justify-center gap-6 px-5 text-center">
        <p className="text-label-caps font-semibold uppercase tracking-[0.1em] text-white">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-display-hero-mobile font-extrabold tracking-[-0.02em] text-white md:text-display-hero">
          {heading}
        </h1>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/admissions"
            className="rounded-full border-2 border-white px-6 py-3 text-nav-link font-medium text-white transition-colors hover:bg-white hover:text-navy"
          >
            Admissions
          </Link>
          <Link
            href="/academics"
            className="rounded-full border-2 border-white px-6 py-3 text-nav-link font-medium text-white transition-colors hover:bg-white hover:text-navy"
          >
            Academics
          </Link>
        </div>
      </div>

      <div className="absolute right-5 bottom-5 flex items-center gap-2 md:right-16 md:bottom-8">
        <button
          type="button"
          onClick={() => goToSlide(activeSlide - 1)}
          aria-label="Previous slide"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-navy"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => goToSlide(activeSlide + 1)}
          aria-label="Next slide"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-navy"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>

      <div
        className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2 md:hidden"
        role="tablist"
        aria-label="Slide selector"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            role="tab"
            aria-selected={index === activeSlide}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => goToSlide(index)}
            className={`h-2 w-2 cursor-pointer rounded-full transition-colors ${
              index === activeSlide ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
