import { NextRequest, NextResponse } from "next/server";

const PLATFORM_DOMAINS = ["localhost", "127.0.0.1"];

function extractSubdomain(hostname: string): string | null {
  const clean = hostname.replace(/^www\./, "");
  const parts = clean.split(".");

  // Check if it matches a known platform domain
  const platformMatch = parts.slice(1).join(".");
  if (PLATFORM_DOMAINS.includes(platformMatch)) {
    return parts[0];
  }

  // For dev, check if it's a subdomain of the platform
  if (parts.length >= 2) {
    return parts[0];
  }

  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = new URL(request.url);
  const hostname = request.headers.get("host") ?? "";
  const subdomain = extractSubdomain(hostname);

  // Public routes — no auth required
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/api/public") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname === "/"
  ) {
    return NextResponse.next();
  }

  // Admin routes — check session
  if (subdomain && pathname.startsWith("/admin")) {
    const sessionCookie = request.cookies.get("session_token");
    if (!sessionCookie) {
      const loginUrl = new URL(`/login?subdomain=${subdomain}`, request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // API routes — check session
  if (pathname.startsWith("/api") && !pathname.startsWith("/api/public")) {
    const sessionCookie = request.cookies.get("session_token");
    if (!sessionCookie) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
