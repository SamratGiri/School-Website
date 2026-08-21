import Image from "next/image";
import Link from "next/link";

import { DeleteButton } from "@/components/admin/delete-button";
import { deleteStaff } from "@/lib/actions/staff";
import { getStaffList } from "@/lib/queries";

export default async function AdminStaffPage() {
  const items = await getStaffList();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-headline-section font-bold text-navy">Staff</h1>
        <Link
          href="/admin/staff/new"
          className="inline-flex items-center justify-center rounded-lg bg-navy px-5 py-3 text-nav-link font-medium text-white transition-colors hover:bg-navy-deep"
        >
          + New Staff Member
        </Link>
      </div>
      <ul className="mt-8 flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-hairline bg-white px-6 py-4"
          >
            <div className="flex items-center gap-4">
              {item.imageUrl && (
                <Image
                  src={item.imageUrl}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-lg object-cover"
                />
              )}
              <div>
                <p className="text-headline-section font-bold text-navy">{item.name}</p>
                <p className="text-body-md text-ink-muted">
                  {item.position} &middot; {item.department}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/admin/staff/${item.id}`}
                className="rounded-lg border border-navy px-4 py-2 text-nav-link font-medium text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Edit
              </Link>
              <form action={deleteStaff}>
                <input type="hidden" name="id" value={item.id} />
                <DeleteButton />
              </form>
            </div>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-lg border border-hairline bg-white px-6 py-8 text-center text-body-md text-ink-muted">
            No staff members yet.
          </li>
        )}
      </ul>
    </div>
  );
}