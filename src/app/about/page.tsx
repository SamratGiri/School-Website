import type { Metadata } from "next";
import type { ReactElement } from "react";

import { AboutStory } from "@/components/about-story";
import { PageIntro } from "@/components/page-intro";
import { PrincipalMessage } from "@/components/principal-message";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ValuesGrid } from "@/components/values-grid";
import type { AboutContent } from "@/types/content";
import { getPublicPageContent } from "@/lib/public-content";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "About Us | Rapti Modern Academy",
  description:
    "Learn about Rapti Modern Academy — our story, our values, and our commitment to academic excellence.",
};

const AboutPage = async (): Promise<ReactElement> => {
  const settings = await getPublicSiteSettings();
  const content = (await getPublicPageContent("about")) as AboutContent;

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro eyebrow="About Us" title="About Rapti Modern Academy" description={content.intro} />
        <AboutStory story={content} />
        <PrincipalMessage settings={settings} />
        <ValuesGrid heading={content.valuesHeading} items={content.values} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default AboutPage;