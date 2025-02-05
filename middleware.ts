import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/mikrozaimy/zaimy-v-almaty") {
    return NextResponse.redirect(new URL("/zaimy-online", request.url));
  }
}

export const config = {
  matcher: ["/mikrozaimy/zaimy-v-almaty"],
};
