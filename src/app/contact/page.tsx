import type { Metadata } from "next";
import type { ReactElement } from "react";

import { ContactForm } from "@/components/contact-form";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { ContactContent } from "@/types/content";
import { getPublicPageContent } from "@/lib/public-content";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "Contact | Rapti Modern Academy",
  description:
    "Get in touch with Rapti Modern Academy — contact details, address, office hours, and how to reach the admissions office.",
};

const PHONE_NUMBERS = [
  "9857835990",
  "9851232328",
  "9857837259",
  "9857837256",
  "9857831684",
];

const ContactPage = async (): Promise<ReactElement> => {
  const settings = await getPublicSiteSettings();
  const content = (await getPublicPageContent("contact")) as ContactContent;
  const { contact } = settings;

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro eyebrow="Contact" title="Contact Us" description={content.intro} />
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-24">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-xl border border-hairline bg-white p-6">
                <MapPinIcon className="h-6 w-6 text-red" />
                <h2 className="mt-4 text-headline-section font-bold text-navy">Visit Us</h2>
                <p className="mt-2 text-body-md text-ink-muted">{contact.address}</p>
              </div>
              <div className="rounded-xl border border-hairline bg-white p-6">
                <MailIcon className="h-6 w-6 text-red" />
                <h2 className="mt-4 text-headline-section font-bold text-navy">Email Us</h2>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-2 block text-body-md text-ink-muted transition-colors hover:text-navy"
                >
                  {contact.email}
                </a>
              </div>
              <div className="rounded-xl border border-hairline bg-white p-6">
                <PhoneIcon className="h-6 w-6 text-red" />
                <h2 className="mt-4 text-headline-section font-bold text-navy">Call Us</h2>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {PHONE_NUMBERS.map((number) => (
                    <li key={number}>
                      <a
                        href={`tel:${number}`}
                        className="block text-body-md text-ink-muted transition-colors hover:text-navy"
                      >
                        {number}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <div>
                <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                  Office Hours
                </p>
                <h2 className="mt-3 text-headline-quote font-bold text-navy">
                  When to Reach Us
                </h2>
                <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-red" />
                <ul className="mt-6 flex flex-col gap-4 text-body-md">
                  <li className="flex items-center justify-between border-b border-hairline pb-3">
                    <span className="text-ink-muted">Sunday – Friday</span>
                    <span className="font-semibold text-navy">7:00 AM – 4:00 PM</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-hairline pb-3">
                    <span className="text-ink-muted">Saturday</span>
                    <span className="font-semibold text-navy">Closed</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-ink-muted">Holidays</span>
                    <span className="font-semibold text-navy">As per calendar</span>
                  </li>
                </ul>
                <p className="mt-8 rounded-xl border border-hairline bg-editorial p-5 text-body-md text-ink-muted">
                  Prefer to talk? Call the office and our staff will be happy to help with
                  admissions and general enquiries.
                </p>
              </div>

              <div>
                <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                  Send a Message
                </p>
                <h2 className="mt-3 text-headline-quote font-bold text-navy">Enquiry Form</h2>
                <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-red" />
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default ContactPage;