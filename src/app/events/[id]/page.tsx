import type { Metadata } from "next";
import type { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MapPinIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { newsEventImageUrl } from "@/lib/image-urls";
import { formatDate } from "@/lib/dates";
import { getEventById } from "@/lib/queries";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "Events | Rapti Modern Academy",
};

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<ReactElement> {
  const { id } = await params;
  const settings = await getPublicSiteSettings();
  const item = await getEventById(Number(id));
  if (!item) notFound();

  const image = newsEventImageUrl(item);

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <article className="bg-white">
          <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
            <Link href="/events" className="text-body-md text-red transition-colors hover:text-navy">
              &larr; All events
            </Link>
            <p className="mt-6 text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
              {formatDate(item.eventDate)}
            </p>
            <h1 className="mt-3 text-display-hero-mobile font-extrabold tracking-[-0.02em] text-ink">
              {item.title}
            </h1>
            <p className="mt-3 flex items-center gap-2 text-body-md text-ink-muted">
              <MapPinIcon className="h-4 w-4" />
              {item.location}
            </p>
            {image && (
              <div className="relative mt-8 aspect-16/9 w-full overflow-hidden rounded-xl">
                <Image src={image} alt={item.title} fill sizes="768px" className="object-cover" />
              </div>
            )}
            <p className="mt-8 text-body-md text-ink">{item.description}</p>
          </div>
        </article>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
