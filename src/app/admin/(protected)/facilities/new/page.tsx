import { FacilityForm } from "@/components/admin/facility-form";

export default function AdminNewFacilityPage() {
  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">New Facility</h1>
      <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
        <FacilityForm />
      </div>
    </div>
  );
}
