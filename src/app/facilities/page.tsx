import type { Metadata } from "next";
import type { ReactElement } from "react";

import { FacilitiesShowcase } from "@/components/facilities-showcase";
import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { facilitiesPage } from "@/lib/site-content";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "Facilities | Rapti Modern Academy",
  description:
    "Explore the campus facilities at Rapti Modern Academy, including the library, reading room, science laboratories, and computer labs.",
};

const FacilitiesPage = async (): Promise<ReactElement> => {
  const settings = await getPublicSiteSettings();

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro
          eyebrow={facilitiesPage.eyebrow}
          title={facilitiesPage.title}
          description={facilitiesPage.intro}
        />
        <FacilitiesShowcase />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default FacilitiesPage;
