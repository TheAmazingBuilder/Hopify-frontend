import { NextRequest, NextResponse } from "next/server";
import { apiBaseUrl, tenantApiUrl } from "@/lib/api/client";
import { getSession } from "@/lib/auth/session";

/**
 * BFF proxy: forwards browser requests to the Laravel API,
 * attaching the Sanctum token from the httpOnly cookie and
 * routing to the clinic's tenant domain. The token never
 * reaches browser JavaScript.
 */
async function proxy(request: NextRequest, path: string[]): Promise<NextResponse> {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  }

  const search = request.nextUrl.search;
  const url = `${tenantApiUrl(session.slug)}/api/v1/${path.join("/")}${search}`;

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const body = hasBody ? await request.text() : undefined;

  const response = await fetch(url, {
    method: request.method,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${session.token}`,
    },
    body: body && body.length > 0 ? body : undefined,
    cache: "no-store",
  });

  const payload = await response.text();
  return new NextResponse(payload, {
    status: response.status,
    headers: { "Content-Type": response.headers.get("Content-Type") ?? "application/json" },
  });
}

type RouteContext = { params: Promise<{ path: string[] }> };

export async function GET(request: NextRequest, context: RouteContext) {
  return proxy(request, (await context.params).path);
}

export async function POST(request: NextRequest, context: RouteContext) {
  return proxy(request, (await context.params).path);
}

export async function PUT(request: NextRequest, context: RouteContext) {
  return proxy(request, (await context.params).path);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return proxy(request, (await context.params).path);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  return proxy(request, (await context.params).path);
}

// Referenced to keep the central base URL documented in one place.
void apiBaseUrl;
