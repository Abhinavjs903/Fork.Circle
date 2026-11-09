import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { saveCollaborationInquiry } from "@/lib/supabase-admin";

export const runtime = "nodejs";

type RawInquiry = Record<string, unknown>;

const homeCollaborationTypes = [
  "Monetary Sponsorship",
  "Goodies / Merchandise",
  "Technology Credits",
  "Prizes / Rewards",
  "Infrastructure Support",
  "Mentorship / Speakers",
  "General Partnership",
];

const allowedCollaborationTypes = new Set<string>([
  ...siteConfig.collaborationTypes,
  ...homeCollaborationTypes,
]);

function readString(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function makeReferenceId() {
  const suffix = crypto.randomUUID().slice(0, 6).toUpperCase();
  return `FLX-${Date.now().toString(36).toUpperCase()}-${suffix}`;
}

export async function POST(request: Request) {
  try {
    if (!request.headers.get("content-type")?.includes("application/json")) {
      return NextResponse.json(
        { success: false, message: "Content-Type must be application/json." },
        { status: 415 }
      );
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 20_000) {
      return NextResponse.json(
        { success: false, message: "Submission is too large." },
        { status: 413 }
      );
    }

    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { success: false, message: "Invalid submission payload." },
        { status: 400 }
      );
    }

    const body = parsed as RawInquiry;

    // Normalize the legacy homepage field names and the collaboration-page names.
    const fullName = readString(body.fullName, 120);
    const email = readString(body.email, 254).toLowerCase();
    const organization = readString(body.organization ?? body.organisation, 160);
    const role = readString(body.role, 120);
    const collaborationType = readString(body.collaborationType, 100);
    const eventName = readString(body.eventName, 180);
    const expectedDate = readString(body.expectedDate ?? body.eventDate, 100);
    const estimatedAudience = readString(
      body.estimatedAudience ?? body.audienceSize,
      100
    );
    const requirements = readString(body.requirements ?? body.message, 5_000);
    const additionalMessage = readString(
      body.additionalMessage ?? (body.requirements ? body.message : ""),
      3_000
    );
    const source =
      body.source === "homepage" ? "homepage" : "collaborate";

    const errors: Record<string, string> = {};

    if (fullName.length < 2) {
      errors.fullName = "Full name must be at least 2 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please provide a valid email address.";
    }

    if (organization.length < 2) {
      errors.organization = "Please provide your organization, company, or college name.";
      errors.organisation = errors.organization;
    }

    if (role.length < 2) {
      errors.role = "Please specify your role.";
    }

    if (!allowedCollaborationTypes.has(collaborationType)) {
      errors.collaborationType = "Please select a valid collaboration type.";
    }

    if (body.source !== "homepage" && eventName.length < 2) {
      errors.eventName = "Please provide your event or initiative name.";
    }

    if (requirements.length < 15) {
      errors.requirements = "Please provide at least 15 characters describing your requirements.";
      errors.message = errors.requirements;
    }

    if (estimatedAudience && !/^[\w\s,+.-]{1,100}$/.test(estimatedAudience)) {
      errors.estimatedAudience = "Please provide a valid audience estimate.";
      errors.audienceSize = errors.estimatedAudience;
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed. Please check the highlighted fields.",
          errors,
        },
        { status: 400 }
      );
    }

    const referenceId = makeReferenceId();

    await saveCollaborationInquiry({
      reference_id: referenceId,
      full_name: fullName,
      email,
      organization,
      role,
      collaboration_type: collaborationType,
      event_name: eventName || null,
      expected_date: expectedDate || null,
      estimated_audience: estimatedAudience || null,
      requirements,
      additional_message: additionalMessage || null,
      source,
    });

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message:
          "Your enquiry has been received. The FLUXON team will review the details and contact you if there is a suitable next step.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[FLUXON INQUIRY ERROR]", error);

    const isConfigurationError =
      error instanceof Error &&
      error.message === "Supabase server environment is not configured.";

    return NextResponse.json(
      {
        success: false,
        message: isConfigurationError
          ? "Enquiry submission is temporarily unavailable. Please try again later or email the FLUXON team."
          : "We could not save your enquiry right now. Please try again or contact the FLUXON team directly.",
      },
      { status: isConfigurationError ? 503 : 500 }
    );
  }
}
