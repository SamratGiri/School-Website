import Image from "next/image";
import Link from "next/link";

import {
  FacebookIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  YoutubeIcon,
} from "@/components/icons";
import { footerQuickLinks, primaryNav } from "@/lib/site-content";
import type { SiteSettings } from "@/lib/site-settings";

interface SiteFooterProps {
  readonly settings: SiteSettings;
}

const GOOGLE_MAPS_SEARCH_URL =
  "https://www.google.com/maps/search/?api=1&query=Ghorahi%20Sub-Metropolitan%20City-16%2C%20Sarra%2C%20Dang%2C%20Nepal";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Ghorahi%2C%20Dang%2C%20Nepal&z=14&output=embed";

const socialIcons = {
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
};

export function SiteFooter({ settings }: SiteFooterProps) {
  const { school, contact, socialLinks } = settings;

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4 md:gap-12 md:px-16 md:py-24">
        <div>
          <Link href="/" className="group flex items-center gap-3" aria-label={school.name}>
            <Image
              src="/screen.png"
              alt=""
              width={56}
              height={60}
              className="h-14 w-auto shrink-0 rounded-sm transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="text-body-md font-bold text-white">
              {school.name.toUpperCase()}
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-body-sm text-[#CBD5E1]">{school.tagline}</p>
          <ul className="mt-5 flex items-center gap-3">
            {socialLinks.map(({ label, href, icon }) => {
              const Icon = socialIcons[icon];
              return (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors duration-200 hover:border-gold hover:text-gold"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="text-label-caps font-semibold uppercase tracking-[0.1em] text-white">
            Quick Links
          </h2>
          <ul className="mt-4 flex flex-col gap-3 text-body-sm text-[#CBD5E1]">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-label-caps font-semibold uppercase tracking-[0.1em] text-white">
            Academics
          </h2>
          <ul className="mt-4 flex flex-col gap-3 text-body-sm text-[#CBD5E1]">
            <li>
              <Link href="/academics" className="transition-colors hover:text-gold">
                +2 Science
              </Link>
            </li>
            <li>
              <Link href="/academics" className="transition-colors hover:text-gold">
                +2 Management
              </Link>
            </li>
            <li>
              <Link href="/admissions" className="transition-colors hover:text-gold">
                Admissions
              </Link>
            </li>
            <li>
              <Link href="/facilities" className="transition-colors hover:text-gold">
                Facilities
              </Link>
            </li>
            {footerQuickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-label-caps font-semibold uppercase tracking-[0.1em] text-white">
            Contact
          </h2>
          <ul className="mt-4 flex flex-col gap-3 text-body-sm text-[#CBD5E1]">
            <li className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{contact.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <MailIcon className="h-4 w-4 shrink-0 text-gold" />
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-gold">
                {contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
              <a href={`tel:${contact.phone}`} className="transition-colors hover:text-gold">
                {contact.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 md:px-16">
        <a href={GOOGLE_MAPS_SEARCH_URL} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-xl border border-white/20 bg-navy-deep transition-shadow hover:shadow-large">
          <iframe
            title={`Map showing the location of ${school.name}`}
            src={MAP_EMBED_URL}
            className="pointer-events-none h-56 w-full border-0 transition-transform group-hover:scale-[1.01] md:h-72"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="flex items-center justify-between border-t border-white/15 px-5 py-3">
            <span className="text-body-sm font-medium text-white">Open in Google Maps</span>
            <span className="text-body-sm text-[#CBD5E1]">↗</span>
          </div>
        </a>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-center text-label-caps text-[#CBD5E1] md:px-16">
          &copy; {new Date().getFullYear()} {school.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}