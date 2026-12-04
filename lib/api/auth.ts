import { apiFetch, tenantApiUrl } from "./client";
import type { ApiUser, AuthResponse } from "./types";

/** Register a new clinic on the central API. */
export function registerClinic(input: {
  clinic_name: string;
  slug: string;
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}): Promise<AuthResponse> {
  return apiFetch<AuthResponse>("/auth/register", { method: "POST", body: input });
}

/** Log in on the clinic's tenant domain. */
export function loginToClinic(slug: string, email: string, password: string): Promise<AuthResponse> {
  return apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: { email, password },
    origin: tenantApiUrl(slug),
  });
}

export function fetchMe(slug: string, token: string): Promise<{ user: ApiUser }> {
  return apiFetch<{ user: ApiUser }>("/auth/me", { token, origin: tenantApiUrl(slug) });
}

export function forgotPassword(slug: string, email: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/forgot-password", {
    method: "POST",
    body: { email },
    origin: tenantApiUrl(slug),
  });
}

export function resetPasswordWithToken(
  slug: string,
  input: { email: string; token: string; password: string; password_confirmation: string },
): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/reset-password", {
    method: "POST",
    body: input,
    origin: tenantApiUrl(slug),
  });
}

export function logoutFromClinic(slug: string, token: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/logout", {
    method: "POST",
    token,
    origin: tenantApiUrl(slug),
  });
}
