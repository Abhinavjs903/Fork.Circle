import { NextRequest, NextResponse } from "next/server";
import { isAuthorisedAdminRequest } from "@/lib/admin-auth";
import { supabase } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const authorised = await isAuthorisedAdminRequest(request);
  if (!authorised) {
    return NextResponse.json(
      { success: false, message: "Unauthorised." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const [listResult, totalResult, newResult] = await Promise.all([
      supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
      supabase.from("inquiries").select("*", { count: "exact", head: true }),
      supabase.from("inquiries").select("*", { count: "exact", head: true }).eq("status", "new"),
    ]);

    if (listResult.error || totalResult.error || newResult.error) {
      console.error("[FLUXON ADMIN INQUIRIES ERROR]", listResult.error || totalResult.error || newResult.error);
      return NextResponse.json(
        { success: false, message: "Could not load enquiries." },
        { status: 500, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      {
        success: true,
        inquiries: listResult.data ?? [],
        counts: {
          total: totalResult.count ?? 0,
          new: newResult.count ?? 0,
        },
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("[FLUXON ADMIN INQUIRIES ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Unexpected error while loading enquiries." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
