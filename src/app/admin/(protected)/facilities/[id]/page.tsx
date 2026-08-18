import { notFound } from "next/navigation";

import { FacilityForm } from "@/components/admin/facility-form";
import { getFacilityById } from "@/lib/queries";

export default async function AdminEditFacilityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getFacilityById(Number(id));
  if (!item) notFound();

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Edit Facility</h1>
      <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
        <FacilityForm
          initialValues={{
            id: item.id,
            title: item.title,
            description: item.description,
            imagePublicId: item.imagePublicId,
            imageUrl: item.imageUrl,
            sortOrder: item.sortOrder,
          }}
        />
      </div>
    </div>
  );
}
