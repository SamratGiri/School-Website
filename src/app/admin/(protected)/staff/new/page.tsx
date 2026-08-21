import { StaffForm } from "@/components/admin/staff-form";

export default function AdminNewStaffPage() {
  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">New Staff Member</h1>
      <div className="mt-8 rounded-lg border border-hairline bg-white p-8">
        <StaffForm />
      </div>
    </div>
  );
}