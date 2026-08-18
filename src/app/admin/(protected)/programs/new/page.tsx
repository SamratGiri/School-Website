import { ProgramForm } from "@/components/admin/program-form";

export default function AdminNewProgramPage() {
  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">New Program</h1>
      <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
        <ProgramForm />
      </div>
    </div>
  );
}
