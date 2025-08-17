import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith("/admin")) {
    const auth = req.headers.get("authorization");
    const user = process.env.ADMIN_USER || "admin";
    const pass = process.env.ADMIN_PASS || "password";

    if (!auth?.startsWith("Basic ")) {
      return new NextResponse("Authentication required", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Secure Area"' }
      });
    }
    const [, base64] = auth.split(" ");
    const [u, p] = Buffer.from(base64, "base64").toString().split(":");
    if (u !== user || p !== pass) {
      return new NextResponse("Forbidden", { status: 403 });
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"]
};
