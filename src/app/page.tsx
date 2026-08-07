import { GallerySection } from "@/components/gallery-section";
import { HeroSection } from "@/components/hero-section";
import { MissionSection } from "@/components/mission-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2 focus:text-navy focus:shadow-md"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <MissionSection />
        <GallerySection />
      </main>
      <SiteFooter />
    </>
  );
}

