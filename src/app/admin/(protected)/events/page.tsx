import Link from "next/link";

import { deleteEvent } from "@/lib/actions/events";
import { formatDate } from "@/lib/dates";
import { getEventsList } from "@/lib/queries";

import { DeleteButton } from "@/components/admin/delete-button";

export default async function AdminEventsPage() {
  const items = await getEventsList();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-headline-section font-bold text-navy">Events</h1>
        <Link
          href="/admin/events/new"
          className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-3 text-nav-link font-medium text-white transition-colors hover:bg-navy-deep"
        >
          + New Event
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
              <p className="text-body-md text-ink-muted">
                {formatDate(item.eventDate)} &middot; {item.location}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/admin/events/${item.id}`}
                className="rounded-sm border border-navy px-4 py-2 text-nav-link font-medium text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Edit
              </Link>
              <form action={deleteEvent}>
                <input type="hidden" name="id" value={item.id} />
                <DeleteButton />
              </form>
            </div>
          </li>
        ))}
        {items.length === 0 && (
          <li className="rounded-sm border border-hairline bg-white px-6 py-8 text-center text-body-md text-ink-muted">
            No events yet.
          </li>
        )}
      </ul>
    </div>
  );
}
