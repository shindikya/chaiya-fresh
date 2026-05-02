import { NextRequest, NextResponse } from "next/server";

// Surface the request pathname to server components via a header.
// app/layout.tsx reads it to set `<html lang>` based on locale prefix (/th).
export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
