import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin/login-form";
import { isDbConfigured } from "@/lib/db";

export const metadata: Metadata = {
  title: "Admin Login | Rapti Modern Academy",
};

export default function AdminLoginPage() {
  // Demo mode: without a database there are no credentials, so go straight in.
  if (!isDbConfigured()) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-editorial px-5">
      <div className="w-full max-w-sm rounded-xl border border-hairline bg-white p-8">
        <h1 className="text-headline-section font-bold text-navy">Admin Login</h1>
        <p className="mt-2 text-body-md text-ink-muted">Sign in to manage the website.</p>
        <LoginForm />
      </div>
    </div>
  );
}
