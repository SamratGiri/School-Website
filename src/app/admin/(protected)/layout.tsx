import Link from "next/link";
import type { ReactNode } from "react";

import { requireAdmin } from "@/lib/auth";

const adminNav = [
  { label: "Dashboard", href: "/admin" },
  { label: "Pages", href: "/admin/pages" },
  { label: "News", href: "/admin/news" },
  { label: "Events", href: "/admin/events" },
  { label: "Staff", href: "/admin/staff" },
  { label: "Documents", href: "/admin/documents" },
  { label: "Enquiries", href: "/admin/enquiries" },
  { label: "Gallery", href: "/admin/gallery" },
  { label: "Programs", href: "/admin/programs" },
  { label: "Facilities", href: "/admin/facilities" },
  { label: "Settings", href: "/admin/settings" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-editorial">
      <header className="border-b border-hairline bg-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-16">
          <Link href="/admin" className="text-headline-section font-bold">
            Rapti Modern Admin
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-body-md text-white/70 transition-colors hover:text-white">
              View site
            </Link>
            <Link href="/admin/settings" className="text-body-md text-white/70 transition-colors hover:text-white">
              Settings
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-8 md:flex-row md:px-16">
        <nav aria-label="Admin" className="shrink-0 md:w-52">
          <ul className="flex flex-row flex-wrap gap-1 md:flex-col">
            {adminNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-sm px-4 py-2.5 text-body-md font-medium text-navy transition-colors hover:bg-hairline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
