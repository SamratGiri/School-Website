import Image from "next/image";
import Link from "next/link";

import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { footerQuickLinks, primaryNav } from "@/lib/site-content";
import type { SiteSettings } from "@/lib/site-settings";

interface SiteFooterProps {
  readonly settings: SiteSettings;
}

const GOOGLE_MAPS_SEARCH_URL =
  "https://www.google.com/maps/search/?api=1&query=Kathmandu%2C+Nepal";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Kathmandu%2C+Nepal&z=15&output=embed";

export function SiteFooter({ settings }: SiteFooterProps) {
  const { school, contact } = settings;

  return (
    <footer className="bg-gradient-to-r from-navy-deep via-navy to-navy-royal text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4 md:gap-12 md:px-16 md:py-24">
        <div>
          <Link href="/" className="group flex items-center gap-3" aria-label={school.name}>
            <Image
              src="/screen.png"
              alt=""
              width={72}
              height={76}
              className="h-18 w-auto shrink-0 rounded-sm transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="whitespace-nowrap text-body-md font-bold text-white">
              {school.name.toUpperCase()}
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-body-md text-white/70">{school.tagline}</p>
        </div>

        <div>
          <h2 className="text-label-caps font-semibold uppercase tracking-[0.1em] text-red">
            Quick Links
          </h2>
          <ul className="mt-4 flex flex-col gap-3 text-body-md text-white/80">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-label-caps font-semibold uppercase tracking-[0.1em] text-red">
            Resources
          </h2>
          <ul className="mt-4 flex flex-col gap-3 text-body-md text-white/80">
            {footerQuickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-label-caps font-semibold uppercase tracking-[0.1em] text-red">
            Contact
          </h2>
          <ul className="mt-4 flex flex-col gap-3 text-body-md text-white/80">
            <li className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{contact.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <MailIcon className="h-4 w-4 shrink-0" />
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
                {contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 shrink-0" />
              <a href={`tel:${contact.phone}`} className="transition-colors hover:text-white">
                {contact.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 md:px-16">
        <a href={GOOGLE_MAPS_SEARCH_URL} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-sm border border-white/20 bg-navy/40 backdrop-blur-sm transition-shadow hover:shadow-md">
          <iframe
            title={`Map showing the location of ${school.name}`}
            src={MAP_EMBED_URL}
            className="pointer-events-none h-64 w-full border-0 transition-transform group-hover:scale-[1.01] md:h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
            <span className="text-body-md font-medium text-white">Open in Google Maps</span>
            <span className="text-body-md text-white/70">↗</span>
          </div>
        </a>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-center text-label-caps text-white/60 md:px-16">
          &copy; {new Date().getFullYear()} {school.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
