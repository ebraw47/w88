import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Catch junk crawl paths (e.g. GSC "Not found (404)" for /$) and send them home.
 * Exact pathname check — avoids path-to-regexp treating `$` as an end anchor.
 */
export function proxy(request: NextRequest) {
  let pathname = request.nextUrl.pathname;
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    // keep raw pathname
  }

  if (pathname === "/$") {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  // Avoid putting `$` in the matcher pattern (path-to-regexp end-anchor).
  // This still runs for single-segment paths like /$.
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
