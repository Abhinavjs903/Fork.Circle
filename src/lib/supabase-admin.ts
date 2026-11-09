import "server-only";

type InquiryRecord = {
  reference_id: string;
  full_name: string;
  email: string;
  organization: string;
  role: string;
  collaboration_type: string;
  event_name: string | null;
  expected_date: string | null;
  estimated_audience: string | null;
  requirements: string;
  additional_message: string | null;
  source: "homepage" | "collaborate";
};

export async function saveCollaborationInquiry(record: InquiryRecord) {
  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Supabase server environment is not configured.");
  }

  const response = await fetch(
    `${supabaseUrl}/rest/v1/collaboration_inquiries`,
    {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(record),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    // Do not return database details to the public API response.
    const detail = await response.text();
    console.error("[FLUXON SUPABASE INSERT FAILED]", response.status, detail);
    throw new Error("Could not persist the collaboration inquiry.");
  }
}
