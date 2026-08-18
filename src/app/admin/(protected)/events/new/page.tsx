import { EventForm } from "@/components/admin/event-form";

export default function AdminNewEventPage() {
  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">New Event</h1>
      <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
        <EventForm />
      </div>
    </div>
  );
}
