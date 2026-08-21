import type { Metadata } from "next";
import type { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { newsEventImageUrl } from "@/lib/image-urls";
import { formatDate } from "@/lib/dates";
import { getNewsById } from "@/lib/queries";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "News | Rapti Modern Academy",
};

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<ReactElement> {
  const { id } = await params;
  const settings = await getPublicSiteSettings();
  const item = await getNewsById(Number(id));
  if (!item) notFound();

  const image = newsEventImageUrl(item);

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <article className="bg-white">
          <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
            <Link href="/news" className="text-body-md text-red transition-colors hover:text-navy">
              &larr; All news
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-navy px-3 py-1 text-label-caps font-semibold tracking-[0.1em] text-white uppercase">
                {item.category}
              </span>
              <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                {formatDate(item.publishedAt)}
              </p>
            </div>
            <h1 className="mt-3 text-display-hero-mobile font-extrabold tracking-[-0.02em] text-ink">
              {item.title}
            </h1>
            {image && (
              <div className="relative mt-8 aspect-16/9 w-full overflow-hidden rounded-xl">
                <Image src={image} alt={item.title} fill sizes="768px" className="object-cover" />
              </div>
            )}
            <p className="mt-8 text-body-lg text-ink-muted">{item.excerpt}</p>
            <p className="mt-6 whitespace-pre-line text-body-md text-ink">{item.body}</p>
          </div>
        </article>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
