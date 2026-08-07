"use client";

import Link from "next/link";
import { useState } from "react";

import {
  FacebookIcon,
  GraduationCapIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  YoutubeIcon,
} from "@/components/icons";
import { contact, primaryNav, school, socialLinks } from "@/lib/site-content";

const socialIcons = {
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
};

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-16 py-2 text-nav-link">
          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, icon }) => {
              const Icon = socialIcons[icon];
              return (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-white/80 transition-colors hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
            <Link
              href={contact.admissionsFormHref}
              className="border-l border-white/20 pl-4 text-white/80 transition-colors hover:text-white"
            >
              Admission Form (School)
            </Link>
          </div>
          <div className="flex items-center gap-6 text-white/80">
            <span className="flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4" />
              {contact.address}
            </span>
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
              {contact.email}
            </a>
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <PhoneIcon className="h-4 w-4" />
              {contact.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-hairline bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-16">
          <Link
            href="/"
            className="flex items-center gap-2 text-headline-section font-bold text-navy"
          >
            <GraduationCapIcon className="h-7 w-7 shrink-0" />
            <span>{school.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8 text-nav-link font-medium">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-navy transition-colors hover:text-red"
                    aria-current={item.href === "/" ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href={contact.admissionsFormHref}
            className="hidden shrink-0 rounded-sm bg-navy px-5 py-3 text-nav-link font-medium text-white transition-colors hover:bg-navy-deep md:inline-flex md:items-center md:justify-center"
          >
            Apply Now
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm text-navy transition-colors hover:bg-editorial md:hidden"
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

        {isMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Primary"
            className="border-t border-hairline bg-white px-5 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1 text-body-md font-medium">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-sm px-2 py-2.5 text-navy transition-colors hover:bg-editorial hover:text-red"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={contact.admissionsFormHref}
              onClick={() => setIsMenuOpen(false)}
              className="mt-4 flex items-center justify-center rounded-sm bg-navy px-5 py-3 text-nav-link font-medium text-white transition-colors hover:bg-navy-deep"
            >
              Apply Now
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
