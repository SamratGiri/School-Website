import { notFound } from "next/navigation";

import { PageContentEditor } from "@/components/admin/page-content-editor";
import { savePage } from "@/lib/actions/pages";
import { getPage } from "@/lib/queries";
import { pageFieldSchemas } from "@/lib/page-schemas";
import type { PageSlug } from "@/types/content";

const EDITABLE_PAGES: readonly PageSlug[] = ["home", "about", "academics", "admissions", "contact"];

export default async function AdminEditPagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!EDITABLE_PAGES.includes(slug as PageSlug)) {
    notFound();
  }

  const pageSlug = slug as PageSlug;
  const page = await getPage(pageSlug);
  const schemaExists = pageFieldSchemas[pageSlug] !== undefined;

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Edit Page: {page.title}</h1>
      {schemaExists ? (
        <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
          <PageContentEditor
            slug={pageSlug}
            initialTitle={page.title}
            initialContent={page.content as unknown as Record<string, unknown>}
            action={savePage}
          />
        </div>
      ) : (
        <p className="mt-8 text-body-md text-ink-muted">
          No edit form is available for this page.
        </p>
      )}
    </div>
  );
}
