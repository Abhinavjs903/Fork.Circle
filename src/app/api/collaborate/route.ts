import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export interface CollaborationRequestBody {
  fullName: string;
  email: string;
  organization: string;
  role: string;
  collaborationType: string;
  eventName: string;
  expectedDate?: string;
  estimatedAudience?: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CollaborationRequestBody;

    const errors: Record<string, string> = {};

    if (!body.fullName || body.fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!body.email || !emailRegex.test(body.email)) {
      errors.email = "Please provide a valid email address.";
    }

    if (!body.organization || body.organization.trim().length < 2) {
      errors.organization = "Please provide your organization, company, or college name.";
    }

    if (!body.role || body.role.trim().length < 2) {
      errors.role = "Please specify your role.";
    }

    if (
      !body.collaborationType ||
      !siteConfig.collaborationTypes.includes(
        body.collaborationType as (typeof siteConfig.collaborationTypes)[number]
      )
    ) {
      errors.collaborationType = "Please select a valid collaboration type.";
    }

    if (!body.eventName || body.eventName.trim().length < 2) {
      errors.eventName = "Please provide your event or initiative name.";
    }

    if (!body.message || body.message.trim().length < 15) {
      errors.message =
        "Please provide brief details about your collaboration requirements (at least 15 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed. Please check the required fields.",
          errors,
        },
        { status: 400 }
      );
    }

    // Generate unique inquiry reference code
    const timestamp = Date.now().toString(36).toUpperCase();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `FLX-${timestamp}-${randomSuffix}`;

    // Log the validated inquiry for backend/observability integration
    console.info(`[FLUXON INQUIRY RECEIVED] [${referenceId}]`, {
      ...body,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      referenceId,
      message:
        "Your collaboration request has been received by the FLUXON Ecosystem team. We will review your requirements and reach out via email within 48 hours.",
      submittedData: {
        fullName: body.fullName,
        organization: body.organization,
        collaborationType: body.collaborationType,
      },
    });
  } catch (error) {
    console.error("[FLUXON INQUIRY ERROR]", error);
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while processing your request. Please try again or email us directly.",
      },
      { status: 500 }
    );
  }
}
