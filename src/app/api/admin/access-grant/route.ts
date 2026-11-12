import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import { createAdminAccessGrant } from "@/lib/admin-access";

const adminEmails = (process.env.FLUXON_ADMIN_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export async function POST(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const signingSecret = process.env.SUPABASE_SECRET_KEY;

  if (!url || !anonKey || !signingSecret) {
    return NextResponse.json({ success: false, message: "Admin authentication is not configured." }, { status: 500 });
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: () => {},
    },
  });

  const { data: { user }, error } = await supabase.auth.getUser();
  const email = user?.email?.trim().toLowerCase();
  if (error || !email || !adminEmails.includes(email)) {
    return NextResponse.json({ success: false, message: "This account is not authorised for admin access." }, { status: 403 });
  }

  const grant = await createAdminAccessGrant(email, signingSecret);
  const response = NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set("fluxon_admin_access", grant, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 60,
  });
  return response;
}
