"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { primaryNav } from "@/lib/site-content";
import type { SiteSettings } from "@/lib/site-settings";

interface SiteHeaderProps {
  readonly settings: SiteSettings;
}

export function SiteHeader({ settings }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { school } = settings;

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  // Shrink header on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-navbar">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-200 md:px-16 ${
          isScrolled ? "py-2.5" : "py-4"
        }`}
      >
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label={school.name}>
          <Image
            src="/screen.png"
            alt=""
            width={56}
            height={60}
            priority
            className="h-14 w-auto shrink-0 rounded-sm transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-body-md font-bold text-navy md:text-headline-section">
              {school.name.toUpperCase()}
            </span>
            <span className="hidden text-label-caps font-medium text-ink-muted md:block">
              Ghorahi, Dang, Nepal
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-nav-link font-medium">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="relative text-navy transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-red after:transition-all after:duration-300 hover:text-red hover:after:w-full"
                  aria-current={item.href === "/" ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/admissions"
          className="hidden h-11 shrink-0 items-center justify-center rounded-lg bg-red px-6 text-nav-link font-semibold text-white shadow-card transition-all duration-200 hover:bg-red-dark md:inline-flex"
        >
          Admission Open
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-navy transition-colors duration-200 hover:bg-editorial lg:hidden"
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
            {isMenuOpen ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-navy/40 transition-opacity duration-300 lg:hidden ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Right-side drawer */}
      <nav
        id="mobile-nav"
        aria-label="Primary"
        className={`fixed top-0 right-0 z-50 flex h-full w-72 flex-col bg-white shadow-large transition-transform duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <span className="text-headline-section font-bold text-navy">Menu</span>
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-navy transition-colors duration-200 hover:bg-editorial"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-5 py-4 text-body-md font-medium">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-lg px-3 py-3 text-navy transition-colors duration-200 hover:bg-editorial hover:text-red"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="border-t border-hairline px-5 py-4">
          <Link
            href="/admissions"
            onClick={() => setIsMenuOpen(false)}
            className="flex h-12 items-center justify-center rounded-lg bg-red px-5 text-nav-link font-semibold text-white transition-colors duration-200 hover:bg-red-dark"
          >
            Admission Open
          </Link>
        </div>
      </nav>
    </header>
  );
}