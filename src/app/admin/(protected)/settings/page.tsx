import { SettingsForm } from "@/components/admin/settings-form";
import { getSiteSettings } from "@/lib/site-settings";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Settings</h1>
      <p className="mt-2 text-body-md text-ink-muted">
        School info and social links shown across the site.
      </p>
      <div className="mt-8 rounded-sm border border-hairline bg-white p-8">
        <SettingsForm
          school={settings.school}
          contact={settings.contact}
          socialLinks={settings.socialLinks}
        />
      </div>
    </div>
  );
}
