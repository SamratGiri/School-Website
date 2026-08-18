import { notFound } from "next/navigation";

import { NewsForm } from "@/components/admin/news-form";
import { getNewsById } from "@/lib/queries";

export default async function AdminEditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getNewsById(Number(id));
  if (!item) notFound();

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Edit News Item</h1>
      <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
        <NewsForm initialValues={item} />
      </div>
    </div>
  );
}
