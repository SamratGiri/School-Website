"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createAdminSession, destroyAdminSession, verifyPassword } from "@/lib/auth";
import { isDbConfigured } from "@/lib/db";
import { getAdminByUsername } from "@/lib/queries";

export interface AuthActionState {
  error: string | null;
}

export async function loginAdmin(
  _previousState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!username || !password) {
    return { error: "Please enter both a username and password." };
  }

  // Demo mode: no database yet, so sign in without checking credentials.
  if (!isDbConfigured()) {
    await createAdminSession(1);
    revalidatePath("/admin", "layout");
    redirect("/admin");
  }

  const admin = await getAdminByUsername(username);
  if (!admin || !verifyPassword(password, admin.passwordHash)) {
    return { error: "Invalid username or password." };
  }

  await createAdminSession(admin.id);
  revalidatePath("/admin", "layout");
  redirect("/admin");
}

export async function logoutAdmin(): Promise<void> {
  await destroyAdminSession();
  revalidatePath("/admin", "layout");
  redirect("/admin/login");
}
