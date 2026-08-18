import { GallerySection } from "@/components/gallery-section";
import { HeroSection } from "@/components/hero-section";
import { MissionSection } from "@/components/mission-section";
import { NewsEventsSection } from "@/components/news-events-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicGalleryImages } from "@/lib/public-data";
import { getPublicPageContent } from "@/lib/public-content";
import { getPublicSiteSettings } from "@/lib/public-settings";
import type { HomeContent } from "@/types/content";

export default async function Home() {
  const settings = await getPublicSiteSettings();
  const content = (await getPublicPageContent("home")) as HomeContent;
  const galleryImages = await getPublicGalleryImages(5);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2 focus:text-navy focus:shadow-md"
      >
        Skip to content
      </a>
      <SiteHeader settings={settings} />
      <main id="main-content" className="flex-1">
        <HeroSection
          eyebrow={content.heroEyebrow}
          heading={content.heroHeading}
          slides={content.heroSlides}
        />
        <MissionSection mission={content} />
        <GallerySection images={galleryImages} />
        <NewsEventsSection />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
