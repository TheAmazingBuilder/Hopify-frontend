import { cookies } from "next/headers";

/**
 * Server-side session: the Sanctum token and the clinic slug
 * live in httpOnly cookies. Browser JavaScript never sees the
 * token; client components go through the BFF proxy.
 */
export const TOKEN_COOKIE = "hopify_token";
export const TENANT_COOKIE = "hopify_tenant";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

export async function setSession(token: string, slug: string): Promise<void> {
  const store = await cookies();
  store.set(TOKEN_COOKIE, token, COOKIE_OPTIONS);
  store.set(TENANT_COOKIE, slug, COOKIE_OPTIONS);
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(TOKEN_COOKIE);
  store.delete(TENANT_COOKIE);
}

export async function getSession(): Promise<{ token: string; slug: string } | null> {
  const store = await cookies();
  const token = store.get(TOKEN_COOKIE)?.value;
  const slug = store.get(TENANT_COOKIE)?.value;
  if (!token || !slug) return null;
  return { token, slug };
}
