import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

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

function clearSupabaseCookies(request: NextRequest, response: NextResponse) {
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
}

export async function middleware(request: NextRequest) {
  const isLoginPage = request.nextUrl.pathname === "/admin/login";
  const response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    if (isLoginPage) return preventCaching(response);
    return preventCaching(
      NextResponse.redirect(new URL("/admin/login?error=configuration", request.url))
    );
  }

  // Logout marker blocks stale Supabase sessions until a fresh login clears it.
  const signedOut = request.cookies.get("fluxon_admin_signed_out")?.value === "1";
  if (signedOut) {
    if (isLoginPage) return preventCaching(response);
    return preventCaching(NextResponse.redirect(new URL("/admin/login", request.url)));
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  const isAdmin = Boolean(
    user?.email && adminEmails.includes(user.email.trim().toLowerCase())
  );

  if (isLoginPage && isAdmin) {
    return preventCaching(NextResponse.redirect(new URL("/admin", request.url)));
  }

  if (!isLoginPage && !isAdmin) {
    const loginUrl = new URL("/admin/login", request.url);
    if (user) loginUrl.searchParams.set("error", "unauthorized");
    return preventCaching(NextResponse.redirect(loginUrl));
  }

  // One successful request is allowed after sign-in. Expire the Supabase
  // cookies in its response, so the next full page load must authenticate again.
  if (!isLoginPage && isAdmin) {
    clearSupabaseCookies(request, response);
  }

  return preventCaching(response);
}

export const config = {
  matcher: ["/admin/:path*"],
};
