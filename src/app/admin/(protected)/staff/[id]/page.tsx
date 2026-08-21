import { notFound } from "next/navigation";

import { StaffForm } from "@/components/admin/staff-form";
import { getStaffById } from "@/lib/queries";

export default async function AdminEditStaffPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getStaffById(Number(id));
  if (!item) notFound();

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Edit Staff Member</h1>
      <div className="mt-8 rounded-lg border border-hairline bg-white p-8">
        <StaffForm initialValues={item} />
      </div>
    </div>
  );
}