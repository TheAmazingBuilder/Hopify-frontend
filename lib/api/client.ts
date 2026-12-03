/**
 * Hopify API client (Laravel backend).
 *
 * Choice: native fetch, no axios. The app is Next.js App Router
 * with server actions; fetch works identically on server and
 * client, needs no extra dependency, and this thin wrapper
 * provides everything axios would (base URL, JSON, typed
 * errors, auth header).
 *
 * Tenant routing: the backend identifies the clinic by domain
 * (slug subdomain). `tenantApiUrl` builds that origin from
 * NEXT_PUBLIC_API_URL, e.g. http://localhost:8000 ->
 * http://my-clinic.localhost:8000.
 */

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(status: number, message: string, errors?: Record<string, string[]>) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export function apiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/$/, "");
}

export function tenantApiUrl(slug: string): string {
  const base = new URL(apiBaseUrl());
  base.hostname = `${slug}.${base.hostname}`;
  return base.toString().replace(/\/$/, "");
}

interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
  /** Full origin override (tenant subdomain). Defaults to central API. */
  origin?: string;
}

export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const origin = options.origin ?? apiBaseUrl();
  const response = await fetch(`${origin}/api/v1${path}`, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      payload?.message ?? `API request failed (${response.status})`,
      payload?.errors,
    );
  }

  return payload as T;
}

/**
 * Client-side fetch through the BFF proxy (app/api/backend):
 * the Sanctum token stays in an httpOnly cookie and never
 * reaches browser JavaScript.
 */
export async function apiClientFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const response = await fetch(`/api/backend${path}`, {
    method: options.method ?? "GET",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      payload?.message ?? `API request failed (${response.status})`,
      payload?.errors,
    );
  }

  return payload as T;
}
