import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicDocumentsList } from "@/lib/public-data";
import { getPublicSiteSettings } from "@/lib/public-settings";

export const metadata: Metadata = {
  title: "Downloads | Rapti Modern Academy",
  description: "Download admission forms, policies, brochures, and the academic calendar.",
};

const DownloadIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="M7 10l5 5 5-5" />
    <path d="M12 15V3" />
  </svg>
);

const DownloadsPage = async () => {
  const settings = await getPublicSiteSettings();
  const documents = await getPublicDocumentsList();

  const categories = [...new Set(documents.map((d) => d.category))];

  return (
    <>
      <SiteHeader settings={settings} />
      <main className="flex-1">
        <PageIntro
          eyebrow="Downloads"
          title="Documents & Downloads"
          description="Access admission forms, school policies, brochures, and the academic calendar."
        />
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-16 md:py-24">
            {documents.length === 0 ? (
              <p className="rounded-lg border border-hairline bg-editorial px-6 py-12 text-center text-body-lg text-ink-muted">
                Documents coming soon.
              </p>
            ) : (
              categories.map((category) => {
                const items = documents.filter((d) => d.category === category);
                return (
                  <div key={category} className="mb-16 last:mb-0">
                    <h2 className="text-headline-quote font-bold text-navy">{category}</h2>
                    <span aria-hidden="true" className="mt-2 block h-1 w-12 rounded-full bg-red" />
                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                      {items.map((doc) => (
                        <a
                          key={doc.id}
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start justify-between gap-4 rounded-xl border border-hairline bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-large"
                        >
                          <div>
                            <h3 className="text-headline-section font-bold text-navy group-hover:text-red">
                              {doc.title}
                            </h3>
                            {doc.description && (
                              <p className="mt-2 text-body-md text-ink-muted">{doc.description}</p>
                            )}
                          </div>
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-soft text-blue transition-colors group-hover:bg-red group-hover:text-white">
                            <DownloadIcon />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
            <p className="mt-8 text-body-sm text-ink-muted">
              Need a document not listed here?{" "}
              <Link href="/contact" className="font-semibold text-red transition-colors hover:text-red-dark">
                Contact the school office
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
};

export default DownloadsPage;