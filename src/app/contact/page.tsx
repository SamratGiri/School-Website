import type { Metadata } from "next";
import type { ReactElement } from "react";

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
    "Get in touch with Rapti Modern Academy — contact details, address, and how to reach the admissions office.",
};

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
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-30">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-sm border border-hairline bg-white p-6">
                <MapPinIcon className="h-6 w-6 text-red" />
                <h2 className="mt-4 text-headline-section font-bold text-navy">Visit Us</h2>
                <p className="mt-2 text-body-md text-ink-muted">{contact.address}</p>
              </div>
              <div className="rounded-sm border border-hairline bg-white p-6">
                <MailIcon className="h-6 w-6 text-red" />
                <h2 className="mt-4 text-headline-section font-bold text-navy">Email Us</h2>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-2 block text-body-md text-ink-muted transition-colors hover:text-navy"
                >
                  {contact.email}
                </a>
              </div>
              <div className="rounded-sm border border-hairline bg-white p-6">
                <PhoneIcon className="h-6 w-6 text-red" />
                <h2 className="mt-4 text-headline-section font-bold text-navy">Call Us</h2>
                <a
                  href={`tel:${contact.phone}`}
                  className="mt-2 block text-body-md text-ink-muted transition-colors hover:text-navy"
                >
                  {contact.phone}
                </a>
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
