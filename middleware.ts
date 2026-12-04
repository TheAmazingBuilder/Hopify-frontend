import { NextResponse, type NextRequest } from "next/server";
import { TENANT_COOKIE, TOKEN_COOKIE } from "@/lib/auth/session";

/**
 * Route protection: /app/* requires a session cookie.
 * Authenticated users are sent away from /login and /signup.
 */
export function middleware(request: NextRequest) {
  const hasSession = Boolean(
    request.cookies.get(TOKEN_COOKIE)?.value && request.cookies.get(TENANT_COOKIE)?.value,
  );
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/app") && !hasSession) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if ((pathname === "/login" || pathname === "/signup") && hasSession) {
    const url = request.nextUrl.clone();
    url.pathname = "/app/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$|widget|api/backend).*)",
  ],
};
