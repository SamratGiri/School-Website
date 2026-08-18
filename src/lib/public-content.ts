import {
  academicsContentDefaults,
  aboutContentDefaults,
  admissionsContentDefaults,
  contactContentDefaults,
  homeContentDefaults,
} from "@/lib/content-defaults";
import { getPage } from "@/lib/queries";
import type { PageContent, PageSlug } from "@/types/content";

const FALLBACK_CONTENT: Record<PageSlug, PageContent> = {
  home: homeContentDefaults,
  about: aboutContentDefaults,
  academics: academicsContentDefaults,
  admissions: admissionsContentDefaults,
  contact: contactContentDefaults,
};

/** Returns page content, falling back to defaults when the DB is unavailable or unseeded. */
export async function getPublicPageContent(slug: PageSlug): Promise<PageContent> {
  try {
    const page = await getPage(slug);
    return page.content;
  } catch {
    return FALLBACK_CONTENT[slug];
  }
}
