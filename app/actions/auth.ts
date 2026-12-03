"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ApiError } from "@/lib/api/client";
import { loginToClinic, logoutFromClinic, registerClinic } from "@/lib/api/auth";
import { clearSession, getSession, setSession } from "@/lib/auth/session";

function errorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    const first = error.errors ? Object.values(error.errors)[0]?.[0] : undefined;
    return first ?? error.message;
  }
  return "Something went wrong. Please try again.";
}

export async function login(formData: FormData) {
  const slug = String(formData.get("clinic") ?? "").trim().toLowerCase();
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!slug) {
    return { error: "Please enter your clinic identifier." };
  }

  try {
    const auth = await loginToClinic(slug, email, password);
    await setSession(auth.token, auth.tenant.slug);
  } catch (error) {
    return { error: errorMessage(error) };
  }

  revalidatePath("/", "layout");
  redirect("/app/dashboard");
}

export async function signup(formData: FormData) {
  const clinicName = String(formData.get("clinicName") ?? "");
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const name = String(formData.get("fullName") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  try {
    const auth = await registerClinic({
      clinic_name: clinicName,
      slug,
      name,
      email,
      password,
      password_confirmation: password,
    });
    await setSession(auth.token, auth.tenant.slug);
  } catch (error) {
    return { error: errorMessage(error) };
  }

  revalidatePath("/", "layout");
  redirect("/app/dashboard");
}

export async function logout() {
  const session = await getSession();
  if (session) {
    try {
      await logoutFromClinic(session.slug, session.token);
    } catch {
      // Token may already be invalid; clear the local session anyway.
    }
  }
  await clearSession();
  revalidatePath("/", "layout");
  redirect("/login");
}

export async function resetPassword(formData: FormData) {
  void formData;
  // Password reset by email is not implemented on the backend yet.
  return { error: "Password reset is not available yet. Please contact your administrator." };
}
