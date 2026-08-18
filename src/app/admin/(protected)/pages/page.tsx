import Link from "next/link";

import { getAllPages } from "@/lib/queries";

export default async function AdminPagesPage() {
  const pages = await getAllPages();

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Pages</h1>
      <p className="mt-2 text-body-md text-ink-muted">
        Edit the content of the five main website pages.
      </p>
      <ul className="mt-8 flex flex-col gap-3">
        {pages.map((page) => (
          <li key={page.slug}>
            <Link
              href={`/admin/pages/${page.slug}`}
              className="flex items-center justify-between rounded-sm border border-hairline bg-white px-6 py-4 transition-colors hover:border-navy"
            >
              <span className="text-headline-section font-bold text-navy">{page.title}</span>
              <span className="text-body-md text-ink-muted">Edit &rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
