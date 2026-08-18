import { NewsForm } from "@/components/admin/news-form";

export default function AdminNewNewsPage() {
  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">New News Item</h1>
      <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
        <NewsForm />
      </div>
    </div>
  );
}
