import type { Metadata } from "next";
import type { ReactElement } from "react";
import Link from "next/link";

import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicNewsList } from "@/lib/public-data";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "News | Rapti Modern Academy",
  description: "The latest news from Rapti Modern Academy.",
};

const NewsPage = async (): Promise<ReactElement> => {
  const settings = await getPublicSiteSettings();
  const items = await getPublicNewsList();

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
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-30">
            {items.length === 0 ? (
              <p className="rounded-sm border border-hairline bg-editorial px-6 py-12 text-center text-body-lg text-ink-muted">
                No news yet.
              </p>
            ) : (
              <ul className="flex flex-col divide-y divide-hairline border-y border-hairline">
                {items.map((item) => (
                  <li key={item.id}>
                    <Link href={`/news/${item.id}`} className="block py-6 transition-colors hover:bg-editorial/50">
                      <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                        {item.publishedAt.toLocaleDateString()}
                      </p>
                      <h2 className="mt-2 text-headline-section font-bold text-navy">{item.title}</h2>
                      <p className="mt-2 text-body-md text-ink-muted">{item.excerpt}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default NewsPage;
