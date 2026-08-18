import type { Metadata } from "next";
import type { ReactElement } from "react";

import { AcademicsApproach } from "@/components/academics-approach";
import { AcademicsPrograms } from "@/components/academics-programs";
import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { AcademicsContent } from "@/types/content";
import { getPublicPageContent } from "@/lib/public-content";
import { getPublicProgramsList } from "@/lib/public-data";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "Academics | Rapti Modern Academy",
  description:
    "Explore the academic programs at Rapti Modern Academy, from early years through higher secondary, and our approach to teaching and learning.",
};

const AcademicsPage = async (): Promise<ReactElement> => {
  const settings = await getPublicSiteSettings();
  const content = (await getPublicPageContent("academics")) as AcademicsContent;
  const programs = await getPublicProgramsList();

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro eyebrow="Academics" title="Academics" description={content.intro} />
        <AcademicsPrograms programs={programs} />
        <AcademicsApproach heading={content.approachHeading} items={content.approach} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default AcademicsPage;
