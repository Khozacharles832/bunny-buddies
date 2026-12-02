import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations";

export async function POST(request: Request) {
  let payload: unknown;
  try { payload = await request.json(); } catch { return NextResponse.json({ success: false, error: "Please submit a valid form." }, { status: 400 }); }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ success: false, error: "Please check the highlighted form fields." }, { status: 400 });

  // This endpoint has no mail provider configured. The website form opens a
  // prefilled email draft instead, so it never reports an unsent enquiry as sent.
  return NextResponse.json({
    success: false,
    error: "Email delivery is not configured. Please use the email button to send your enquiry.",
  }, { status: 503 });
}
