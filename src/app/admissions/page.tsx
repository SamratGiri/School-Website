import type { Metadata } from "next";
import type { ReactElement } from "react";

import { AdmissionsRequirements } from "@/components/admissions-requirements";
import { AdmissionsSteps } from "@/components/admissions-steps";
import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { AdmissionsContent } from "@/types/content";
import { getPublicPageContent } from "@/lib/public-content";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "Admissions | Rapti Modern Academy",
  description:
    "Learn how to apply to Rapti Modern Academy — the admissions process, required documents, and how to contact our admissions office.",
};

const AdmissionsPage = async (): Promise<ReactElement> => {
  const settings = await getPublicSiteSettings();
  const content = (await getPublicPageContent("admissions")) as AdmissionsContent;

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro eyebrow="Admissions" title="Admissions" description={content.intro} />
        <AdmissionsSteps heading="How to Apply" steps={content.steps} />
        <AdmissionsRequirements
          requirementsHeading={content.requirementsHeading}
          requirements={content.requirements}
          ctaTitle={content.ctaTitle}
          ctaDescription={content.ctaDescription}
          contactEmail={settings.contact.email}
        />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default AdmissionsPage;
