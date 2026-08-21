import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/fade-in";
import { MapPinIcon } from "@/components/icons";
import { formatDate } from "@/lib/dates";
import { newsEventImageUrl } from "@/lib/image-urls";
import { getPublicEventsList, getPublicNewsList } from "@/lib/public-data";

const NEWS_PREVIEW_COUNT = 3;
const EVENTS_PREVIEW_COUNT = 3;

export async function NewsEventsSection() {
  const [newsItems, eventItems] = await Promise.all([
    getPublicNewsList(),
    getPublicEventsList(),
  ]);

  const recentNews = newsItems.slice(0, NEWS_PREVIEW_COUNT);
  const upcomingEvents = eventItems.slice(0, EVENTS_PREVIEW_COUNT);

  return (
    <section aria-labelledby="news-events-heading" className="bg-editorial">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn amount={0.3}>
            <h2
              id="news-events-heading"
              className="text-headline-section font-bold tracking-[0.05em] text-navy uppercase"
            >
              Latest News
            </h2>
            <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-red" />
            {recentNews.length === 0 ? (
              <p className="mt-6 text-body-md text-ink-muted">No news yet.</p>
            ) : (
              <ul className="mt-6 flex flex-col gap-5">
                {recentNews.map((item) => {
                  const image = newsEventImageUrl(item);
                  return (
                    <li key={item.id}>
                      <Link
                        href={`/news/${item.id}`}
                        className="group flex items-center gap-5 rounded-xl border border-hairline bg-white p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-large"
                      >
                        {image && (
                          <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg">
                            <Image
                              src={image}
                              alt={item.title}
                              fill
                              sizes="112px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-navy px-2 py-0.5 text-label-caps font-semibold tracking-[0.1em] text-white uppercase">
                              {item.category}
                            </span>
                            <p className="text-label-caps text-ink-muted">
                              {formatDate(item.publishedAt)}
                            </p>
                          </div>
                          <p className="mt-1.5 text-body-lg font-semibold text-navy group-hover:text-red">
                            {item.title}
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
            <Link
              href="/news"
              className="mt-6 inline-block text-nav-link font-semibold text-red transition-colors hover:text-red-dark"
            >
              View all news &rarr;
            </Link>
          </FadeIn>

          <FadeIn delay={0.15} amount={0.3}>
            <h2
              className="text-headline-section font-bold tracking-[0.05em] text-navy uppercase"
              id="events-heading"
            >
              Upcoming Events
            </h2>
            <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-red" />
            {upcomingEvents.length === 0 ? (
              <p className="mt-6 text-body-md text-ink-muted">No upcoming events.</p>
            ) : (
              <ul className="mt-6 flex flex-col gap-5">
                {upcomingEvents.map((item) => {
                  const image = newsEventImageUrl(item);
                  return (
                    <li key={item.id}>
                      <Link
                        href={`/events/${item.id}`}
                        className="group flex items-center gap-5 rounded-xl border border-hairline bg-white p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-large"
                      >
                        {image && (
                          <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg">
                            <Image
                              src={image}
                              alt={item.title}
                              fill
                              sizes="112px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                            {formatDate(item.eventDate)}
                          </p>
                          <p className="mt-1.5 text-body-lg font-semibold text-navy group-hover:text-red">
                            {item.title}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-body-sm text-ink-muted">
                            <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
                            {item.location}
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
            <Link
              href="/events"
              className="mt-6 inline-block text-nav-link font-semibold text-red transition-colors hover:text-red-dark"
            >
              View all events &rarr;
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}