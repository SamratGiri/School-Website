import { notFound } from "next/navigation";

import { EventForm } from "@/components/admin/event-form";
import { getEventById } from "@/lib/queries";

export default async function AdminEditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getEventById(Number(id));
  if (!item) notFound();

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Edit Event</h1>
      <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
        <EventForm initialValues={item} />
      </div>
    </div>
  );
}
