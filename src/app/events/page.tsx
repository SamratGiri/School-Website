import type { Metadata } from "next";
import type { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";

import { MapPinIcon } from "@/components/icons";
import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { newsEventImageUrl } from "@/lib/image-urls";
import { formatDate } from "@/lib/dates";
import { getPublicEventsList } from "@/lib/public-data";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "Events | Rapti Modern Academy",
  description: "Upcoming events and calendar highlights at Rapti Modern Academy.",
};

const EventsPage = async (): Promise<ReactElement> => {
  const settings = await getPublicSiteSettings();
  const items = await getPublicEventsList();

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro
          eyebrow="Events"
          title="Upcoming Events"
          description="Mark your calendar — events and activities at Rapti Modern Academy."
        />
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-24">
            {items.length === 0 ? (
              <p className="rounded-lg border border-hairline bg-editorial px-6 py-12 text-center text-body-lg text-ink-muted">
                No upcoming events.
              </p>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                {items.map((item) => {
                  const image = newsEventImageUrl(item);
                  return (
                    <Link
                      key={item.id}
                      href={`/events/${item.id}`}
                      className="group flex flex-col overflow-hidden rounded-xl border border-hairline bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-large"
                    >
                      {image && (
                        <div className="relative aspect-16/9 w-full overflow-hidden">
                          <Image
                            src={image}
                            alt={item.title}
                            fill
                            sizes="(min-width: 768px) 50vw, 90vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                          {formatDate(item.eventDate)}
                        </p>
                        <h2 className="mt-2 text-headline-section font-bold text-navy group-hover:text-red">
                          {item.title}
                        </h2>
                        <p className="mt-2 flex items-center gap-1.5 text-body-md text-ink-muted">
                          <MapPinIcon className="h-4 w-4 shrink-0" />
                          {item.location}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-1 text-nav-link font-semibold text-red transition-colors group-hover:text-red-dark">
                          View Details
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                            aria-hidden="true"
                          >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default EventsPage;