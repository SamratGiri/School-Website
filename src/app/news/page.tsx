import type { Metadata } from "next";
import type { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";

import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { newsEventImageUrl } from "@/lib/image-urls";
import { formatDate } from "@/lib/dates";
import { getPublicNewsList } from "@/lib/public-data";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "News | Rapti Modern Academy",
  description: "The latest news from Rapti Modern Academy.",
};

const CATEGORIES = ["All", "Sports", "Academic", "Events", "Notice"] as const;

const NewsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}): Promise<ReactElement> => {
  const { category } = await searchParams;
  const settings = await getPublicSiteSettings();
  const allItems = await getPublicNewsList();
  const activeCategory = CATEGORIES.includes(category as (typeof CATEGORIES)[number])
    ? (category as (typeof CATEGORIES)[number])
    : "All";
  const items =
    activeCategory === "All"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro
          eyebrow="News"
          title="School News"
          description="Updates and announcements from Rapti Modern Academy."
        />
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-24">
            <nav aria-label="News categories" className="flex flex-wrap gap-2">
              {CATEGORIES.map((option) => {
                const isActive = option === activeCategory;
                const href =
                  option === "All"
                    ? "/news"
                    : `/news?category=${encodeURIComponent(option)}`;
                return (
                  <Link
                    key={option}
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-nav-link font-medium transition-colors ${
                      isActive
                        ? "bg-navy text-white"
                        : "border border-hairline bg-white text-navy hover:bg-editorial"
                    }`}
                  >
                    {option}
                  </Link>
                );
              })}
            </nav>

            {items.length === 0 ? (
              <p className="mt-10 rounded-lg border border-hairline bg-editorial px-6 py-12 text-center text-body-lg text-ink-muted">
                No news in this category yet.
              </p>
            ) : (
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                {items.map((item) => {
                  const image = newsEventImageUrl(item);
                  return (
                    <Link
                      key={item.id}
                      href={`/news/${item.id}`}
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
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-navy px-2.5 py-0.5 text-label-caps font-semibold tracking-[0.1em] text-white uppercase">
                            {item.category}
                          </span>
                          <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                            {formatDate(item.publishedAt)}
                          </p>
                        </div>
                        <h2 className="mt-3 text-headline-section font-bold text-navy group-hover:text-red">
                          {item.title}
                        </h2>
                        <p className="mt-2 text-body-md text-ink-muted">{item.excerpt}</p>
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

export default NewsPage;