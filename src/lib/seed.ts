import { config } from "dotenv";

config({ path: ".env.local" });

import { hashPassword } from "@/lib/auth";
import {
  academicsContentDefaults,
  aboutContentDefaults,
  admissionsContentDefaults,
  contactContentDefaults,
  contactDefaults,
  homeContentDefaults,
  schoolDefaults,
  socialLinksDefaults,
} from "@/lib/content-defaults";
import { getDb } from "@/lib/db";
import { admins, pages, programs, settings } from "@/lib/schema";

const db = getDb();

const PROGRAM_DEFAULTS = [
  {
    title: "Early Years",
    level: "Nursery – Kindergarten",
    description:
      "Play-based learning that builds early literacy, numeracy, and the confidence to thrive in school.",
  },
  {
    title: "Primary School",
    level: "Grades 1 – 5",
    description:
      "A broad foundation in language, mathematics, science, and the humanities, taught through hands-on activities.",
  },
  {
    title: "Lower Secondary",
    level: "Grades 6 – 8",
    description:
      "Deeper subject study that develops critical thinking, research habits, and independent learning.",
  },
  {
    title: "Secondary School",
    level: "Grades 9 – 10 (SEE)",
    description:
      "Rigorous preparation for the Secondary Education Examination with structured revision and assessment.",
  },
  {
    title: "Higher Secondary (+2)",
    level: "Grades 11 – 12",
    description:
      "Specialized streams in Science, Management, and Humanities with focused university preparation.",
  },
] as const;

async function seedPages(): Promise<void> {
  const pageData = [
    { slug: "home", title: "Home", content: homeContentDefaults },
    { slug: "about", title: "About Us", content: aboutContentDefaults },
    { slug: "academics", title: "Academics", content: academicsContentDefaults },
    { slug: "admissions", title: "Admissions", content: admissionsContentDefaults },
    { slug: "contact", title: "Contact", content: contactContentDefaults },
  ];

  for (const page of pageData) {
    await db
      .insert(pages)
      .values(page)
      .onConflictDoNothing({ target: pages.slug });
  }
}

async function seedSettings(): Promise<void> {
  await db
    .insert(settings)
    .values([
      { key: "school", value: schoolDefaults },
      { key: "contact", value: contactDefaults },
      { key: "socialLinks", value: socialLinksDefaults },
    ])
    .onConflictDoNothing();
}

async function seedPrograms(): Promise<void> {
  for (const [index, program] of PROGRAM_DEFAULTS.entries()) {
    await db
      .insert(programs)
      .values({ ...program, sortOrder: index })
      .onConflictDoNothing({ target: programs.title });
  }
}

async function seedAdmin(): Promise<void> {
  const username = process.env.ADMIN_USERNAME ?? "admin";
  const password = process.env.ADMIN_PASSWORD ?? "admin123";
  const existing = await db.select().from(admins).limit(1);
  if (existing.length > 0) return;

  await db.insert(admins).values({ username, passwordHash: hashPassword(password) });
  console.log(`Created admin user "${username}" with password "${password}".`);
  console.log("Change the password after first login (update ADMIN_PASSWORD and re-run).");
}

async function main(): Promise<void> {
  console.log("Seeding database…");
  await seedPages();
  await seedSettings();
  await seedPrograms();
  await seedAdmin();
  console.log("Gallery starts empty — upload photos from the admin panel.");
  console.log("Done.");
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
