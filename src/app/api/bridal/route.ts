import { NextRequest, NextResponse } from "next/server";
import { createBridalInquiry } from "@/lib/db";
import { validateBridalInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = validateBridalInput(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const inquiry = createBridalInquiry(parsed.data);
    return NextResponse.json(
      {
        reference: inquiry.reference,
        status: inquiry.status,
        inquiry,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Bridal inquiry creation failed:", err);
    return NextResponse.json(
      { error: "Unable to save your bridal inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
