import Link from "next/link";

import { GraduationCapIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { contact, footerQuickLinks, school } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 md:gap-12 md:px-16 md:py-30">
        <div>
          <div className="flex items-center gap-2 text-headline-section font-bold">
            <GraduationCapIcon className="h-7 w-7 shrink-0" />
            <span>{school.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-body-md text-white/70">
            {school.tagline}
          </p>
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
              <a
                href={`mailto:${contact.email}`}
                className="transition-colors hover:text-white"
              >
                {contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 shrink-0" />
              <a
                href={`tel:${contact.phone}`}
                className="transition-colors hover:text-white"
              >
                {contact.phone}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-label-caps font-semibold uppercase tracking-[0.1em] text-red">
            Quick Links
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
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-center text-label-caps text-white/60 md:px-16">
          &copy; {new Date().getFullYear()} {school.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
