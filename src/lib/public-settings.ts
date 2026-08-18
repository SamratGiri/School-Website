import { getSiteSettings } from "@/lib/site-settings";
import type { SiteSettings } from "@/lib/site-settings";

const FALLBACK: SiteSettings = {
  school: {
    name: "Rapti Modern Academy",
    shortName: "Rapti Modern",
    tagline: "Academic excellence with a global perspective.",
  },
  contact: {
    address: "123 Academy Road, Kathmandu, Nepal",
    email: "info@raptimodernacademy.edu.np",
    phone: "+977-1-000-0000",
  },
  socialLinks: [
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "YouTube", href: "#", icon: "youtube" },
  ],
};

/** Returns site settings, falling back to defaults when the DB is unavailable. */
export async function getPublicSiteSettings(): Promise<SiteSettings> {
  try {
    return await getSiteSettings();
  } catch {
    return FALLBACK;
  }
}
