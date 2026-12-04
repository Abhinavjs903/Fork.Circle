import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/server";

export const runtime = "nodejs";

type InquiryPayload = {
  fullName?: unknown;
  email?: unknown;
  organisation?: unknown;
  organization?: unknown;
  role?: unknown;
  collaborationType?: unknown;
  eventName?: unknown;
  eventDate?: unknown;
  expectedDate?: unknown;
  audienceSize?: unknown;
  estimatedAudience?: unknown;
  requirements?: unknown;
  message?: unknown;
};

const asText = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const fullName = asText(body.fullName);
    const email = asText(body.email).toLowerCase();
    const organisation = asText(body.organisation ?? body.organization);
    const role = asText(body.role);
    const collaborationType = asText(body.collaborationType);
    const eventName = asText(body.eventName) || null;
    const requirements = asText(body.requirements) || asText(body.message);
    const additionalMessage =
      body.requirements !== undefined ? asText(body.message) || null : null;

    // The database column is DATE; free-text dates such as "Q4" are not valid dates.
    const rawDate = asText(body.eventDate ?? body.expectedDate);
    const expectedEventDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
      ? rawDate
      : null;

    const rawAudience = asText(body.audienceSize ?? body.estimatedAudience);
    const estimatedAudience = rawAudience ? Number(rawAudience) : null;

    const errors: Record<string, string> = {};
    if (fullName.length < 2) errors.fullName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Enter a valid email address.";
    }
    if (organisation.length < 2) errors.organisation = "Enter your organisation.";
    if (role.length < 2) errors.role = "Enter your role.";
    if (!collaborationType) errors.collaborationType = "Select a collaboration type.";
    if (requirements.length < 15) {
      errors.requirements = "Please describe your requirements (at least 15 characters).";
    }
    if (rawAudience && (!Number.isSafeInteger(estimatedAudience) || (estimatedAudience ?? 0) < 1)) {
      errors.audienceSize = "Audience size must be a positive whole number.";
    }

    if (Object.keys(errors).length) {
      return NextResponse.json(
        { success: false, message: "Please check the submitted fields.", errors },
        { status: 400 }
      );
    }

    const referenceId = `FLX-${randomUUID().slice(0, 8).toUpperCase()}`;
    const { error } = await supabase.from("inquiries").insert({
      reference_id: referenceId,
      full_name: fullName,
      email,
      organisation,
      role,
      collaboration_type: collaborationType,
      event_name: eventName,
      expected_event_date: expectedEventDate,
      estimated_audience: estimatedAudience,
      requirements,
      additional_message: additionalMessage,
      status: "new",
    });

    if (error) {
      console.error("[Fork Circle INQUIRY INSERT ERROR]", error);
      return NextResponse.json(
        { success: false, message: "We could not save your enquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      referenceId,
      message: "Your enquiry has been received. The Fork Circle team will review it and contact you.",
    });
  } catch (error) {
    console.error("[Fork Circle INQUIRY ERROR]", error);
    return NextResponse.json(
      { success: false, message: "Invalid request or unexpected server error." },
      { status: 400 }
    );
  }
}
