import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

// In Next.js 16 the old `middleware` convention is renamed to `proxy`.
// This guarantees every visitor has a stable session id so their saved jobs
// and applications persist — a lightweight stand-in for full auth.
export function proxy(request: NextRequest) {
  if (request.cookies.get(SESSION_COOKIE)?.value) {
    return NextResponse.next();
  }

  const uid = crypto.randomUUID();
  // Set on the request so the current render can already read it...
  request.cookies.set(SESSION_COOKIE, uid);
  const res = NextResponse.next({ request });
  // ...and on the response so the browser stores it for next time.
  res.cookies.set(SESSION_COOKIE, uid, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
