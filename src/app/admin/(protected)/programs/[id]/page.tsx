import { notFound } from "next/navigation";

import { ProgramForm } from "@/components/admin/program-form";
import { getProgramById } from "@/lib/queries";

export default async function AdminEditProgramPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getProgramById(Number(id));
  if (!item) notFound();

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Edit Program</h1>
      <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
        <ProgramForm initialValues={item} />
      </div>
    </div>
  );
}
