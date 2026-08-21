import { AboutPreviewSection } from "@/components/about-preview-section";
import { CtaSection } from "@/components/cta-section";
import { GallerySection } from "@/components/gallery-section";
import { HeroSection } from "@/components/hero-section";
import { MissionSection } from "@/components/mission-section";
import { NewsEventsSection } from "@/components/news-events-section";
import { ProgramsSection } from "@/components/programs-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StatsBar } from "@/components/stats-bar";
import { getPublicGalleryImages } from "@/lib/public-data";
import { getPublicPageContent } from "@/lib/public-content";
import { getPublicSiteSettings } from "@/lib/public-settings";
import type { AboutContent, HomeContent } from "@/types/content";

export default async function Home() {
  const settings = await getPublicSiteSettings();
  const content = (await getPublicPageContent("home")) as HomeContent;
  const aboutContent = (await getPublicPageContent("about")) as AboutContent;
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
          tagline={content.heroTagline}
          description={content.heroDescription}
          slides={content.heroSlides}
        />
        <ProgramsSection />
        <AboutPreviewSection content={aboutContent} />
        <MissionSection mission={content} />
        <StatsBar />
        <NewsEventsSection />
        <CtaSection
          title="Begin Your Journey at Rapti Modern Academy"
          description="Take the first step toward a bright future. Admissions are now open for +2 Science and +2 Management programs."
        />
        <GallerySection images={galleryImages} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}