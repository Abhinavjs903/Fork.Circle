import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

const logoutCookie = "fluxon_admin_signed_out";

export async function POST(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return NextResponse.json(
      { success: false, message: "Supabase authentication is not configured." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  const response = NextResponse.json(
    { success: true },
    { headers: { "Cache-Control": "no-store" } }
  );

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet: { name: string; value: string; options?: Record<string, unknown> }[]) => {
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value);
        });
      },
    },
  });

  const { error } = await supabase.auth.signOut({ scope: "global" });
  if (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  for (const cookie of request.cookies.getAll()) {
    if (cookie.name.startsWith("sb-")) {
      response.cookies.set(cookie.name, "", {
        path: "/",
        maxAge: 0,
        expires: new Date(0),
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });
    }
  }

  // This marker makes the server deny dashboard access even if a stale
  // Supabase cookie survives. It is removed only after a fresh login.
  response.cookies.set(logoutCookie, "1", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json(
    { success: true },
    { headers: { "Cache-Control": "no-store" } }
  );
  response.cookies.set(logoutCookie, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  });
  return response;
}
