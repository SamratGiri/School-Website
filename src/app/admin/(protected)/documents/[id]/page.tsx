import { notFound } from "next/navigation";

import { DocumentForm } from "@/components/admin/document-form";
import { getDocumentById } from "@/lib/queries";

export default async function AdminEditDocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getDocumentById(Number(id));
  if (!item) notFound();

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Edit Document</h1>
      <div className="mt-8 rounded-lg border border-hairline bg-white p-8">
        <DocumentForm initialValues={item} />
      </div>
    </div>
  );
}