import { contactDefaults, schoolDefaults, socialLinksDefaults } from "@/lib/content-defaults";
import { getSetting } from "@/lib/queries";

export interface SchoolSettings {
  name: string;
  shortName: string;
  tagline: string;
}

export interface ContactSettings {
  address: string;
  email: string;
  phone: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "facebook" | "youtube";
}

export interface SiteSettings {
  school: SchoolSettings;
  contact: ContactSettings;
  socialLinks: SocialLink[];
}

/** Reads settings from the DB, falling back to defaults when rows are missing. */
export async function getSiteSettings(): Promise<SiteSettings> {
  const [school, contact, socialLinks] = await Promise.all([
    getSetting<SchoolSettings>("school"),
    getSetting<ContactSettings>("contact"),
    getSetting<SocialLink[]>("socialLinks"),
  ]);

  return {
    school: school ?? { ...schoolDefaults },
    contact: contact ?? { ...contactDefaults },
    socialLinks: socialLinks ?? [...socialLinksDefaults],
  };
}
