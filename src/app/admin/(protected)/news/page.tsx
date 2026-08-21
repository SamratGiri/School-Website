import Link from "next/link";

import { deleteNews } from "@/lib/actions/news";
import { formatDate } from "@/lib/dates";
import { getNewsList } from "@/lib/queries";

import { DeleteButton } from "@/components/admin/delete-button";

export default async function AdminNewsPage() {
  const items = await getNewsList();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-headline-section font-bold text-navy">News</h1>
        <Link
          href="/admin/news/new"
          className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-3 text-nav-link font-medium text-white transition-colors hover:bg-navy-deep"
        >
          + New News Item
        </Link>
      </div>
      <ul className="mt-8 flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-hairline bg-white px-6 py-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-navy px-2.5 py-0.5 text-label-caps font-semibold tracking-[0.1em] text-white uppercase">
                  {item.category}
                </span>
                <p className="text-body-md text-ink-muted">
                  {formatDate(item.publishedAt)}
                </p>
              </div>
              <p className="mt-2 text-headline-section font-bold text-navy">{item.title}</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/admin/news/${item.id}`}
                className="rounded-sm border border-navy px-4 py-2 text-nav-link font-medium text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Edit
              </Link>
              <form action={deleteNews}>
                <input type="hidden" name="id" value={item.id} />
                <DeleteButton />
              </form>
            </div>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-sm border border-hairline bg-white px-6 py-8 text-center text-body-md text-ink-muted">
            No news items yet.
          </li>
        )}
      </ul>
    </div>
  );
}
