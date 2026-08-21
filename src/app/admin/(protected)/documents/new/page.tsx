import { DocumentForm } from "@/components/admin/document-form";

export default function AdminNewDocumentPage() {
  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">New Document</h1>
      <div className="mt-8 rounded-lg border border-hairline bg-white p-8">
        <DocumentForm />
      </div>
    </div>
  );
}