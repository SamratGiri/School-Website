import Link from "next/link";

import { deleteProgram } from "@/lib/actions/programs";
import { getProgramsList } from "@/lib/queries";

import { DeleteButton } from "@/components/admin/delete-button";

export default async function AdminProgramsPage() {
  const items = await getProgramsList();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-headline-section font-bold text-navy">Programs</h1>
        <Link
          href="/admin/programs/new"
          className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-3 text-nav-link font-medium text-white transition-colors hover:bg-navy-deep"
        >
          + New Program
        </Link>
      </div>
      <ul className="mt-8 flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-hairline bg-white px-6 py-4"
          >
            <div>
              <p className="text-headline-section font-bold text-navy">{item.title}</p>
              <p className="text-label-caps font-semibold tracking-[0.1em] text-red uppercase">
                {item.level}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/admin/programs/${item.id}`}
                className="rounded-sm border border-navy px-4 py-2 text-nav-link font-medium text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Edit
              </Link>
              <form action={deleteProgram}>
                <input type="hidden" name="id" value={item.id} />
                <DeleteButton />
              </form>
            </div>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-sm border border-hairline bg-white px-6 py-8 text-center text-body-md text-ink-muted">
            No programs yet.
          </li>
        )}
      </ul>
    </div>
  );
}
