import { MailIcon, PhoneIcon } from "@/components/icons";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteEnquiryAction, markEnquiryReadAction } from "@/lib/actions/enquiries";
import { formatDateTime } from "@/lib/dates";
import { getEnquiriesList } from "@/lib/queries";

export default async function AdminEnquiriesPage() {
  const enquiries = await getEnquiriesList();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-headline-section font-bold text-navy">Enquiries</h1>
        <span className="rounded-full bg-blue-soft px-3 py-1 text-body-sm font-semibold text-blue">
          {enquiries.length} total
        </span>
      </div>

      <ul className="mt-8 flex flex-col gap-4">
        {enquiries.map((item) => (
          <li
            key={item.id}
            className={`rounded-lg border bg-white px-6 py-5 ${
              item.isRead ? "border-hairline" : "border-navy/30"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-headline-section font-bold text-navy">{item.name}</p>
                  {!item.isRead && (
                    <span className="rounded-full bg-red px-2.5 py-0.5 text-label-caps font-semibold tracking-[0.1em] text-white uppercase">
                      New
                    </span>
                  )}
                </div>
                <p className="mt-1 text-body-sm text-ink-muted">
                  {formatDateTime(item.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {!item.isRead && (
                  <form action={markEnquiryReadAction}>
                    <input type="hidden" name="id" value={item.id} />
                    <button
                      type="submit"
                      className="rounded-lg border border-navy px-4 py-2 text-nav-link font-medium text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                      Mark read
                    </button>
                  </form>
                )}
                <form action={deleteEnquiryAction}>
                  <input type="hidden" name="id" value={item.id} />
                  <DeleteButton />
                </form>
              </div>
            </div>

            <p className="mt-4 text-headline-section font-bold text-navy">{item.subject}</p>
            <p className="mt-2 whitespace-pre-line text-body-md text-ink-muted">{item.message}</p>

            <div className="mt-4 flex flex-wrap gap-5 text-body-sm">
              <a
                href={`mailto:${item.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-navy transition-colors hover:text-red"
              >
                <MailIcon className="h-4 w-4" />
                {item.email}
              </a>
              {item.phone && (
                <a
                  href={`tel:${item.phone}`}
                  className="inline-flex items-center gap-1.5 font-medium text-navy transition-colors hover:text-red"
                >
                  <PhoneIcon className="h-4 w-4" />
                  {item.phone}
                </a>
              )}
            </div>
          </li>
        ))}

        {enquiries.length === 0 && (
          <li className="rounded-lg border border-hairline bg-white px-6 py-12 text-center text-body-md text-ink-muted">
            No enquiries yet. Messages from the public contact form will appear here.
          </li>
        )}
      </ul>
    </div>
  );
}