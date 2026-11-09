
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";

export async function GET() {
  try {
    const { error } = await supabaseAdmin
      .from("inquiries")
      .select("id")
      .limit(1);

    if (error) {
      console.error("Supabase health check failed:", error.message);

      return NextResponse.json(
        { success: false, message: "Database connection failed" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "FLUXON database connected",
    });
  } catch (error) {
    console.error("Health check error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
