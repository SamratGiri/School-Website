import type { Metadata } from "next";
import type { ReactElement } from "react";

import { GalleryGrid } from "@/components/gallery-grid";
import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicGalleryImages } from "@/lib/public-data";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "Gallery | Rapti Modern Academy",
  description:
    "Browse photos of life at Rapti Modern Academy — classrooms, laboratories, performances, and everyday moments on campus.",
};

const GalleryPage = async (): Promise<ReactElement> => {
  const settings = await getPublicSiteSettings();
  const images = await getPublicGalleryImages();

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro
          eyebrow="Gallery"
          title="Life at Rapti Modern Academy"
          description="A look at the moments that define our community — classrooms, laboratories, performances, and everyday life on campus."
        />
        <GalleryGrid images={images} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default GalleryPage;
