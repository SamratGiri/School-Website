import Link from "next/link";

import { FadeIn } from "@/components/fade-in";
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
    <section aria-labelledby="news-events-heading" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-16 md:py-30">
        <FadeIn amount={0.3}>
          <h2
            id="news-events-heading"
            className="text-headline-section font-bold tracking-[0.05em] text-navy uppercase"
          >
            News
          </h2>
          {recentNews.length === 0 ? (
            <p className="mt-6 text-body-md text-ink-muted">No news yet.</p>
          ) : (
            <ul className="mt-6 flex flex-col divide-y divide-hairline border-y border-hairline">
              {recentNews.map((item) => (
                <li key={item.id}>
                  <Link href={`/news/${item.id}`} className="block py-4">
                    <p className="text-body-md text-ink-muted">
                      {item.publishedAt.toLocaleDateString()}
                    </p>
                    <p className="text-headline-section font-bold text-navy">{item.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/news"
            className="mt-6 inline-block text-nav-link font-medium text-red transition-colors hover:text-navy"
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
          {upcomingEvents.length === 0 ? (
            <p className="mt-6 text-body-md text-ink-muted">No upcoming events.</p>
          ) : (
            <ul className="mt-6 flex flex-col divide-y divide-hairline border-y border-hairline">
              {upcomingEvents.map((item) => (
                <li key={item.id}>
                  <Link href={`/events/${item.id}`} className="block py-4">
                    <p className="text-body-md text-ink-muted">
                      {item.eventDate.toLocaleDateString()}
                    </p>
                    <p className="text-headline-section font-bold text-navy">{item.title}</p>
                    <p className="text-body-md text-ink-muted">{item.location}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/events"
            className="mt-6 inline-block text-nav-link font-medium text-red transition-colors hover:text-navy"
          >
            View all events &rarr;
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
