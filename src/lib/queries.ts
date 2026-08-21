import { asc, desc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";

import {
  academicsContentDefaults,
  aboutContentDefaults,
  admissionsContentDefaults,
  contactContentDefaults,
  homeContentDefaults,
} from "@/lib/content-defaults";
import { getDb, isDbConfigured } from "@/lib/db";
import {
  admins,
  documents,
  enquiries,
  events,
  facilities,
  gallery,
  news,
  pages,
  programs,
  settings,
  staff,
} from "@/lib/schema";
import type { PageContent, PageSlug } from "@/types/content";

const DB_CACHE_REVALIDATE = 300; // seconds; admin writes call revalidatePath to bust it

const PAGE_TITLES: Record<PageSlug, string> = {
  home: "Home",
  about: "About Us",
  academics: "Academics",
  admissions: "Admissions",
  contact: "Contact",
};

const PAGE_DEFAULTS: Record<PageSlug, PageContent> = {
  home: homeContentDefaults,
  about: aboutContentDefaults,
  academics: academicsContentDefaults,
  admissions: admissionsContentDefaults,
  contact: contactContentDefaults,
};

export const getPage = unstable_cache(
  async (slug: PageSlug): Promise<{ title: string; content: PageContent }> => {
    if (!isDbConfigured()) {
      return { title: PAGE_TITLES[slug], content: PAGE_DEFAULTS[slug] };
    }

    const rows = await getDb().select().from(pages).where(eq(pages.slug, slug)).limit(1);
    if (rows.length === 0) {
      return { title: PAGE_TITLES[slug], content: PAGE_DEFAULTS[slug] };
    }
    return { title: rows[0].title, content: rows[0].content as PageContent };
  },
  ["page"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["pages"] }
);

export const getAllPages = unstable_cache(
  async (): Promise<{ slug: string; title: string; updatedAt: Date }[]> => {
    if (!isDbConfigured()) {
      const now = new Date();
      return (Object.keys(PAGE_TITLES) as PageSlug[]).map((slug) => ({
        slug,
        title: PAGE_TITLES[slug],
        updatedAt: now,
      }));
    }

    return getDb()
      .select({ slug: pages.slug, title: pages.title, updatedAt: pages.updatedAt })
      .from(pages)
      .orderBy(asc(pages.slug));
  },
  ["all-pages"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["pages"] }
);

export async function updatePage(
  slug: string,
  title: string,
  content: PageContent
): Promise<void> {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb()
    .update(pages)
    .set({ title, content, updatedAt: new Date() })
    .where(eq(pages.slug, slug));
}

export const getNewsList = unstable_cache(
  async () => {
    if (!isDbConfigured()) return [];
    return getDb().select().from(news).orderBy(desc(news.publishedAt));
  },
  ["news-list"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["news"] }
);

export const getNewsById = unstable_cache(
  async (id: number) => {
    if (!isDbConfigured()) return null;
    const rows = await getDb().select().from(news).where(eq(news.id, id)).limit(1);
    return rows[0] ?? null;
  },
  ["news"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["news"] }
);

export async function createNewsItem(input: {
  title: string;
  excerpt: string;
  body: string;
  category: string;
  imagePublicId: string | null;
  imageUrl: string | null;
  publishedAt: Date;
}) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  const rows = await getDb().insert(news).values(input).returning({ id: news.id });
  return rows[0].id;
}

export async function updateNewsItem(
  id: number,
  input: {
    title: string;
    excerpt: string;
    body: string;
    category: string;
    imagePublicId: string | null;
    imageUrl: string | null;
    publishedAt: Date;
  }
) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().update(news).set(input).where(eq(news.id, id));
}

export async function deleteNewsItem(id: number) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().delete(news).where(eq(news.id, id));
}

export const getEventsList = unstable_cache(
  async () => {
    if (!isDbConfigured()) return [];
    return getDb().select().from(events).orderBy(asc(events.eventDate));
  },
  ["events-list"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["events"] }
);

export const getEventById = unstable_cache(
  async (id: number) => {
    if (!isDbConfigured()) return null;
    const rows = await getDb().select().from(events).where(eq(events.id, id)).limit(1);
    return rows[0] ?? null;
  },
  ["event"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["events"] }
);

export async function createEventItem(input: {
  title: string;
  description: string;
  imagePublicId: string | null;
  imageUrl: string | null;
  eventDate: Date;
  location: string;
}) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  const rows = await getDb().insert(events).values(input).returning({ id: events.id });
  return rows[0].id;
}

export async function updateEventItem(
  id: number,
  input: {
    title: string;
    description: string;
    imagePublicId: string | null;
    imageUrl: string | null;
    eventDate: Date;
    location: string;
  }
) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().update(events).set(input).where(eq(events.id, id));
}

export async function deleteEventItem(id: number) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().delete(events).where(eq(events.id, id));
}

export const getGalleryImages = unstable_cache(
  async (limit?: number) => {
    if (!isDbConfigured()) return [];
    const query = getDb().select().from(gallery).orderBy(desc(gallery.createdAt));
    return typeof limit === "number" ? query.limit(limit) : query;
  },
  ["gallery-list"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["gallery"] }
);

export const getGalleryImageById = unstable_cache(
  async (id: number) => {
    if (!isDbConfigured()) return null;
    const rows = await getDb().select().from(gallery).where(eq(gallery.id, id)).limit(1);
    return rows[0] ?? null;
  },
  ["gallery"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["gallery"] }
);

export async function addGalleryImage(input: {
  publicId: string;
  secureUrl: string;
  width: number | null;
  height: number | null;
  alt: string;
  tag: string | null;
}) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  const rows = await getDb().insert(gallery).values(input).returning({ id: gallery.id });
  return rows[0].id;
}

export async function updateGalleryImage(
  id: number,
  input: { alt: string; tag: string | null }
) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().update(gallery).set(input).where(eq(gallery.id, id));
}

export async function deleteGalleryImage(id: number) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().delete(gallery).where(eq(gallery.id, id));
}

export const getProgramsList = unstable_cache(
  async () => {
    if (!isDbConfigured()) return [];
    return getDb().select().from(programs).orderBy(asc(programs.sortOrder));
  },
  ["programs-list"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["programs"] }
);

export const getProgramById = unstable_cache(
  async (id: number) => {
    if (!isDbConfigured()) return null;
    const rows = await getDb().select().from(programs).where(eq(programs.id, id)).limit(1);
    return rows[0] ?? null;
  },
  ["program"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["programs"] }
);

export async function createProgramItem(input: {
  title: string;
  level: string;
  description: string;
  sortOrder: number;
}) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  const rows = await getDb().insert(programs).values(input).returning({ id: programs.id });
  return rows[0].id;
}

export async function updateProgramItem(
  id: number,
  input: { title: string; level: string; description: string; sortOrder: number }
) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().update(programs).set(input).where(eq(programs.id, id));
}

export async function deleteProgramItem(id: number) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().delete(programs).where(eq(programs.id, id));
}

export const getSetting = unstable_cache(
  async <T>(key: string): Promise<T | null> => {
    if (!isDbConfigured()) return null;
    const rows = await getDb().select().from(settings).where(eq(settings.key, key)).limit(1);
    return rows.length === 0 ? null : (rows[0].value as T);
  },
  ["setting"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["settings"] }
);

export async function setSetting(key: string, value: unknown): Promise<void> {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb()
    .insert(settings)
    .values({ key, value, updatedAt: new Date() })
    .onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } });
}

export const getFacilitiesList = unstable_cache(
  async () => {
    if (!isDbConfigured()) return [];
    return getDb().select().from(facilities).orderBy(asc(facilities.sortOrder));
  },
  ["facilities-list"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["facilities"] }
);

export const getFacilityById = unstable_cache(
  async (id: number) => {
    if (!isDbConfigured()) return null;
    const rows = await getDb().select().from(facilities).where(eq(facilities.id, id)).limit(1);
    return rows[0] ?? null;
  },
  ["facility"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["facilities"] }
);

export async function createFacility(input: {
  title: string;
  description: string;
  imagePublicId: string | null;
  imageUrl: string | null;
  sortOrder: number;
}) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  const rows = await getDb().insert(facilities).values(input).returning({ id: facilities.id });
  return rows[0].id;
}

export async function updateFacility(
  id: number,
  input: { title: string; description: string; imagePublicId: string | null; imageUrl: string | null; sortOrder: number }
) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().update(facilities).set(input).where(eq(facilities.id, id));
}

export async function deleteFacility(id: number) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().delete(facilities).where(eq(facilities.id, id));
}

export async function getAdminByUsername(username: string) {
  if (!isDbConfigured()) return null;
  const rows = await getDb().select().from(admins).where(eq(admins.username, username)).limit(1);
  return rows[0] ?? null;
}

export const getStaffList = unstable_cache(
  async () => {
    if (!isDbConfigured()) return [];
    return getDb().select().from(staff).orderBy(asc(staff.sortOrder));
  },
  ["staff-list"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["staff"] }
);

export const getStaffById = unstable_cache(
  async (id: number) => {
    if (!isDbConfigured()) return null;
    const rows = await getDb().select().from(staff).where(eq(staff.id, id)).limit(1);
    return rows[0] ?? null;
  },
  ["staff"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["staff"] }
);

export async function createStaffItem(input: {
  name: string;
  position: string;
  department: string;
  email: string | null;
  phone: string | null;
  imagePublicId: string | null;
  imageUrl: string | null;
  sortOrder: number;
}) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  const rows = await getDb().insert(staff).values(input).returning({ id: staff.id });
  return rows[0].id;
}

export async function updateStaffItem(
  id: number,
  input: {
    name: string;
    position: string;
    department: string;
    email: string | null;
    phone: string | null;
    imagePublicId: string | null;
    imageUrl: string | null;
    sortOrder: number;
  }
) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().update(staff).set(input).where(eq(staff.id, id));
}

export async function deleteStaffItem(id: number) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().delete(staff).where(eq(staff.id, id));
}

export const getDocumentsList = unstable_cache(
  async () => {
    if (!isDbConfigured()) return [];
    return getDb().select().from(documents).orderBy(asc(documents.sortOrder));
  },
  ["documents-list"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["documents"] }
);

export const getDocumentById = unstable_cache(
  async (id: number) => {
    if (!isDbConfigured()) return null;
    const rows = await getDb().select().from(documents).where(eq(documents.id, id)).limit(1);
    return rows[0] ?? null;
  },
  ["document"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["documents"] }
);

export async function createDocumentItem(input: {
  title: string;
  category: string;
  description: string | null;
  fileUrl: string;
  filePublicId: string | null;
  sortOrder: number;
}) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  const rows = await getDb().insert(documents).values(input).returning({ id: documents.id });
  return rows[0].id;
}

export async function updateDocumentItem(
  id: number,
  input: {
    title: string;
    category: string;
    description: string | null;
    fileUrl: string;
    filePublicId: string | null;
    sortOrder: number;
  }
) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().update(documents).set(input).where(eq(documents.id, id));
}

export async function deleteDocumentItem(id: number) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().delete(documents).where(eq(documents.id, id));
}

export const getEnquiriesList = unstable_cache(
  async () => {
    if (!isDbConfigured()) return [];
    return getDb().select().from(enquiries).orderBy(desc(enquiries.createdAt));
  },
  ["enquiries-list"],
  { revalidate: DB_CACHE_REVALIDATE, tags: ["enquiries"] }
);

export async function markEnquiryRead(id: number) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().update(enquiries).set({ isRead: true }).where(eq(enquiries.id, id));
}

export async function deleteEnquiry(id: number) {
  if (!isDbConfigured()) {
    throw new Error(
      "No database is configured. Add DATABASE_URL to .env.local (see .env.example) to save changes."
    );
  }
  await getDb().delete(enquiries).where(eq(enquiries.id, id));
}
