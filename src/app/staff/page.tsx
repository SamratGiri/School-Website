import type { Metadata } from "next";
import Image from "next/image";

import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicStaffList } from "@/lib/public-data";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "Staff | Rapti Modern Academy",
  description: "Meet the dedicated faculty and staff of Rapti Modern Academy.",
};

const StaffPage = async () => {
  const settings = await getPublicSiteSettings();
  const staffMembers = await getPublicStaffList();

  const departments = [...new Set(staffMembers.map((s) => s.department))];

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro
          eyebrow="Staff"
          title="Our Faculty & Staff"
          description="Meet the dedicated educators and staff who make Rapti Modern Academy a place of learning and growth."
        />
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-24">
            {staffMembers.length === 0 ? (
              <p className="rounded-lg border border-hairline bg-editorial px-6 py-12 text-center text-body-lg text-ink-muted">
                Staff directory coming soon.
              </p>
            ) : (
              departments.map((dept) => {
                const members = staffMembers.filter((s) => s.department === dept);
                return (
                  <div key={dept} className="mb-16 last:mb-0">
                    <h2 className="text-headline-quote font-bold text-navy">{dept}</h2>
                    <span aria-hidden="true" className="mt-2 block h-1 w-12 rounded-full bg-red" />
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {members.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-start gap-5 rounded-xl border border-hairline bg-white p-6 shadow-card"
                        >
                          {member.imageUrl ? (
                            <Image
                              src={member.imageUrl}
                              alt={member.name}
                              width={64}
                              height={64}
                              className="h-16 w-16 shrink-0 rounded-xl object-cover"
                            />
                          ) : (
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-headline-section font-bold text-blue">
                              {member.name.charAt(0)}
                            </div>
                          )}
                          <div>
                            <h3 className="text-headline-section font-bold text-navy">
                              {member.name}
                            </h3>
                            <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                              {member.position}
                            </p>
                            {member.email && (
                              <a
                                href={`mailto:${member.email}`}
                                className="mt-2 block text-body-sm text-ink-muted transition-colors hover:text-navy"
                              >
                                {member.email}
                              </a>
                            )}
                            {member.phone && (
                              <a
                                href={`tel:${member.phone}`}
                                className="mt-1 block text-body-sm text-ink-muted transition-colors hover:text-navy"
                              >
                                {member.phone}
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default StaffPage;