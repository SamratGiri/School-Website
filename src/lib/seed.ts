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
import { admins, documents, events, news, pages, programs, settings, staff } from "@/lib/schema";

const db = getDb();

const PROGRAM_DEFAULTS = [
  {
    title: "+2 Science",
    level: "Grades 11 – 12",
    description:
      "A rigorous program in physics, chemistry, and biology with mathematics, preparing students for medical, engineering, and pure science careers.",
  },
  {
    title: "+2 Management",
    level: "Grades 11 – 12",
    description:
      "A comprehensive program covering accounting, business studies, and economics, building the foundation for careers in business, finance, and administration.",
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
      .onConflictDoUpdate({
        target: pages.slug,
        set: { title: page.title, content: page.content, updatedAt: new Date() },
      });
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
    .onConflictDoUpdate({
      target: settings.key,
      set: { value: settings.value, updatedAt: new Date() },
    });
}

async function seedPrograms(): Promise<void> {
  // Reset to the school's actual programs so stale default rows are removed.
  await db.delete(programs);
  for (const [index, program] of PROGRAM_DEFAULTS.entries()) {
    await db.insert(programs).values({ ...program, sortOrder: index });
  }
}

async function seedNews(): Promise<void> {
  const existing = await db.select().from(news).limit(1);
  if (existing.length > 0) return;

  await db.insert(news).values({
    title: "Passion Running Shield Competition-2082",
    excerpt:
      "Rapti Modern Academy proudly hosted the Passion Running Shield Competition-2082, bringing together athletes from across the district in a celebration of sportsmanship and determination.",
    body: "The Passion Running Shield Competition-2082 was held on the Rapti Modern Academy campus with enthusiastic participation from schools across the region.\n\nStudents competed across multiple race categories, demonstrating remarkable endurance and team spirit. The event showcased the strong sporting culture of our community and our commitment to holistic student development.\n\nWe congratulate all participants and winners, and thank the teachers, volunteers, and supporters who made the event a resounding success.",
    category: "Sports",
    publishedAt: new Date("2082-01-15T00:00:00+05:45"),
  });
}

async function seedStaff(): Promise<void> {
  const existing = await db.select().from(staff).limit(1);
  if (existing.length > 0) return;

  const STAFF_DEFAULTS = [
    {
      name: "Principal",
      position: "Principal",
      department: "Administration",
      email: "raptimodernacademy@gmail.com",
      phone: "9857835990",
      sortOrder: 0,
    },
    {
      name: "Office Staff",
      position: "Administrative Officer",
      department: "Administration",
      email: "raptimodernacademy@gmail.com",
      phone: "9857835990",
      sortOrder: 1,
    },
    {
      name: "Science Faculty",
      position: "+2 Science Coordinator",
      department: "Science",
      email: "raptimodernacademy@gmail.com",
      sortOrder: 2,
    },
    {
      name: "Management Faculty",
      position: "+2 Management Coordinator",
      department: "Management",
      email: "raptimodernacademy@gmail.com",
      sortOrder: 3,
    },
  ];

  for (const [index, member] of STAFF_DEFAULTS.entries()) {
    await db.insert(staff).values({ ...member, sortOrder: index });
  }
}

async function seedDocuments(): Promise<void> {
  const existing = await db.select().from(documents).limit(1);
  if (existing.length > 0) return;

  const DOCUMENT_DEFAULTS = [
    {
      title: "Admission Form (+2 Science & Management)",
      category: "Form",
      description:
        "Download the admission form for the +2 Science and +2 Management programs.",
      fileUrl: "#",
      sortOrder: 0,
    },
    {
      title: "School Brochure",
      category: "Brochure",
      description: "An overview of programs, facilities, and campus life at Rapti Modern Academy.",
      fileUrl: "#",
      sortOrder: 1,
    },
    {
      title: "Academic Calendar 2082",
      category: "Calendar",
      description: "Important dates for the academic year including exams and holidays.",
      fileUrl: "#",
      sortOrder: 2,
    },
    {
      title: "School Policies",
      category: "Policy",
      description: "Code of conduct, attendance, and examination policies.",
      fileUrl: "#",
      sortOrder: 3,
    },
  ];

  for (const [index, doc] of DOCUMENT_DEFAULTS.entries()) {
    await db.insert(documents).values({ ...doc, sortOrder: index });
  }
}

async function seedEvents(): Promise<void> {
  const existing = await db.select().from(events).limit(1);
  if (existing.length > 0) return;

  await db.insert(events).values([
    {
      title: "Parent-Teacher Meeting",
      description:
        "An opportunity for parents to meet teachers, discuss student progress, and learn about the upcoming academic term. All parents are encouraged to attend.",
      eventDate: new Date("2082-03-10T10:00:00+05:45"),
      location: "Rapti Modern Academy Campus",
    },
    {
      title: "Annual Sports Day",
      description:
        "A day of athletics, team games, and celebration as students compete across multiple events. Parents and community members are warmly invited.",
      eventDate: new Date("2082-05-02T08:00:00+05:45"),
      location: "School Playground, Ghorahi",
    },
    {
      title: "Admission Open House",
      description:
        "Visit the campus, meet our teachers, and learn about the +2 Science and +2 Management programs. Admissions for the new session are open.",
      eventDate: new Date("2082-06-15T09:00:00+05:45"),
      location: "Rapti Modern Academy Campus",
    },
  ]);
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
  await seedNews();
  await seedEvents();
  await seedStaff();
  await seedDocuments();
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
