import { NextResponse, type NextRequest } from "next/server";
import { verifyAdminAccessGrant } from "@/lib/admin-access";

const adminEmails = (process.env.FLUXON_ADMIN_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

function preventCaching(response: NextResponse) {
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  response.headers.set("Pragma", "no-cache");
  response.headers.set("Expires", "0");
  return response;
}

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const response = NextResponse.next({ request });

  if (path === "/admin/login") return preventCaching(response);

  const secret = process.env.SUPABASE_SECRET_KEY;
  const grant = request.cookies.get("fluxon_admin_access")?.value;
  const valid = Boolean(
    secret &&
    grant &&
    await verifyAdminAccessGrant(grant, secret, adminEmails)
  );

  if (!valid) {
    const loginUrl = new URL("/admin/login", request.url);
    return preventCaching(NextResponse.redirect(loginUrl));
  }

  // Consume the signed one-time grant on the first dashboard request.
  response.cookies.set("fluxon_admin_access", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 0,
    expires: new Date(0),
  });
  return preventCaching(response);
}

export const config = {
  matcher: ["/admin/:path*"],
};
