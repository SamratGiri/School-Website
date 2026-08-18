"use client";

import { useActionState } from "react";

import { FormError } from "@/components/admin/form-error";
import { FormField, TextArea, TextInput } from "@/components/admin/form-field";
import { SubmitButton } from "@/components/admin/submit-button";
import { saveSettings } from "@/lib/actions/settings";
import type { SettingsActionState } from "@/lib/actions/settings";
import type { ContactSettings, SchoolSettings, SocialLink } from "@/lib/site-settings";

interface SettingsFormProps {
  readonly school: SchoolSettings;
  readonly contact: ContactSettings;
  readonly socialLinks: SocialLink[];
}

export function SettingsForm({ school, contact, socialLinks }: SettingsFormProps) {
  const [state, formAction] = useActionState<SettingsActionState, FormData>(saveSettings, {
    error: null,
  });
  const facebook = socialLinks.find((link) => link.icon === "facebook")?.href ?? "";
  const youtube = socialLinks.find((link) => link.icon === "youtube")?.href ?? "";

  return (
    <form action={formAction} className="flex flex-col gap-8">
      <FormError error={state.error} />

      <div>
        <h2 className="text-headline-section font-bold text-navy">School Info</h2>
        <div className="mt-4 flex flex-col gap-5">
          <FormField label="School name" htmlFor="school.name">
            <TextInput name="school.name" id="school.name" defaultValue={school.name} required />
          </FormField>
          <FormField label="Short name" htmlFor="school.shortName">
            <TextInput name="school.shortName" id="school.shortName" defaultValue={school.shortName} />
          </FormField>
          <FormField label="Tagline" htmlFor="school.tagline">
            <TextArea name="school.tagline" id="school.tagline" defaultValue={school.tagline} rows={2} />
          </FormField>
        </div>
      </div>

      <div>
        <h2 className="text-headline-section font-bold text-navy">Contact</h2>
        <div className="mt-4 flex flex-col gap-5">
          <FormField label="Address" htmlFor="contact.address">
            <TextArea name="contact.address" id="contact.address" defaultValue={contact.address} rows={2} />
          </FormField>
          <FormField label="Email" htmlFor="contact.email">
            <TextInput name="contact.email" id="contact.email" type="email" defaultValue={contact.email} required />
          </FormField>
          <FormField label="Phone" htmlFor="contact.phone">
            <TextInput name="contact.phone" id="contact.phone" defaultValue={contact.phone} />
          </FormField>
        </div>
      </div>

      <div>
        <h2 className="text-headline-section font-bold text-navy">Social Links</h2>
        <div className="mt-4 flex flex-col gap-5">
          <FormField label="Facebook URL" htmlFor="social.facebook">
            <TextInput name="social.facebook" id="social.facebook" type="url" defaultValue={facebook} />
          </FormField>
          <FormField label="YouTube URL" htmlFor="social.youtube">
            <TextInput name="social.youtube" id="social.youtube" type="url" defaultValue={youtube} />
          </FormField>
        </div>
      </div>

      <div>
        <SubmitButton label="Save Settings" />
      </div>
    </form>
  );
}
