"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { HeroSlide } from "@/types/content";

interface HeroSectionProps {
  readonly eyebrow: string;
  readonly heading: string;
  readonly tagline: string;
  readonly description: string;
  readonly slides: readonly HeroSlide[];
}

export function HeroSection({
  eyebrow,
  heading,
  tagline,
  description,
  slides,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const slideCount = slides.length;

  const goToSlide = (index: number) => {
    setActiveSlide(((index % slideCount) + slideCount) % slideCount);
  };

  return (
    <section aria-label="Introduction" className="relative overflow-hidden bg-editorial">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-16 md:py-24">
        <div className="text-center md:text-left">
          <p className="text-label-caps font-semibold uppercase tracking-[0.1em] text-red">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-display-hero-mobile font-bold tracking-[-0.02em] text-navy md:text-display-hero">
            {heading}
          </h1>
          <p className="mt-3 text-body-lg font-semibold text-gold-dark">{tagline}</p>
          <p className="mx-auto mt-5 max-w-xl text-body-lg text-ink-muted md:mx-0">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <Link
              href="/admissions"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-red px-7 text-nav-link font-semibold text-white shadow-card transition-all duration-200 hover:bg-red-dark hover:shadow-large"
            >
              Admission Open
            </Link>
            <Link
              href="/academics"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-navy bg-white px-7 text-nav-link font-semibold text-navy transition-colors duration-200 hover:bg-navy hover:text-white"
            >
              Explore Programs
            </Link>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -top-4 -right-2 h-24 w-1 rounded-full bg-gold md:-right-6"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-2 h-10 w-10 rounded-lg bg-red/10"
          />
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl shadow-large">
            {slides.map((slide, index) => (
              <Image
                key={slide.image}
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="(min-width: 768px) 50vw, 90vw"
                className={`object-cover transition-opacity duration-700 ${
                  index === activeSlide ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {slideCount > 1 && (
            <div className="mt-4 flex justify-center gap-2 md:justify-start">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === activeSlide ? "true" : undefined}
                  onClick={() => goToSlide(index)}
                  className={`h-2 w-6 cursor-pointer rounded-full transition-colors ${
                    index === activeSlide ? "bg-red" : "bg-blue/30"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <a
        href="#mission"
        aria-label="Scroll down to content"
        className="absolute bottom-4 left-1/2 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-navy/20 text-navy/60 transition-colors hover:border-navy hover:text-navy md:flex"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 animate-bounce"
          aria-hidden="true"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </a>
    </section>
  );
}