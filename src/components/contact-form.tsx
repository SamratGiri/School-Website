"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { submitContact } from "@/lib/actions/contact";
import { contactFormSchema } from "@/lib/contact-schema";
import type { ContactFormValues } from "@/lib/contact-schema";

type Status = "idle" | "success" | "error";

const fieldClass =
  "w-full rounded-lg border border-border bg-white px-4 py-3 text-body-md text-ink outline-none transition-colors focus:border-blue";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setFormError(null);

    const formData = new FormData();
    formData.set("name", data.name);
    formData.set("email", data.email);
    formData.set("phone", data.phone ?? "");
    formData.set("subject", data.subject);
    formData.set("message", data.message);
    formData.set("website", data.website ?? "");

    const result = await submitContact({ status: "idle", formError: null }, formData);
    if (result.status === "success") {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setFormError(result.formError);
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-green-300 bg-green-50 p-10 text-center">
        <p className="text-headline-section font-bold text-navy">Message Sent</p>
        <p className="mx-auto mt-3 max-w-sm text-body-md text-ink-muted">
          Thank you for reaching out. Our office will get back to you as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-navy px-6 text-nav-link font-semibold text-white transition-colors hover:bg-navy-deep"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
      {/* Honeypot — hidden from humans, irresistible to bots */}
      <div className="absolute -left-[9999px] -top-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {formError && (
        <p className="rounded-lg border border-red/30 bg-red/5 px-4 py-3 text-body-md text-red">
          {formError}
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
            Name *
          </label>
          <input id="name" type="text" {...register("name")} className={fieldClass} />
          {errors.name && <p className="mt-1 text-body-sm text-red">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
            Email *
          </label>
          <input id="email" type="email" {...register("email")} className={fieldClass} />
          {errors.email && <p className="mt-1 text-body-sm text-red">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
            Phone
          </label>
          <input id="phone" type="tel" {...register("phone")} className={fieldClass} />
          {errors.phone && <p className="mt-1 text-body-sm text-red">{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor="subject" className="mb-1.5 block text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
            Subject *
          </label>
          <input id="subject" type="text" {...register("subject")} className={fieldClass} />
          {errors.subject && <p className="mt-1 text-body-sm text-red">{errors.subject.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-label-caps font-semibold tracking-[0.1em] text-navy uppercase">
          Message *
        </label>
        <textarea id="message" rows={5} {...register("message")} className={fieldClass} />
        {errors.message && <p className="mt-1 text-body-sm text-red">{errors.message.message}</p>}
      </div>

      <div>
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center rounded-lg bg-red px-8 text-nav-link font-semibold text-white shadow-card transition-all duration-200 hover:bg-red-dark hover:shadow-large"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}