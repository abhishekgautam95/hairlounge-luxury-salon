import { NextRequest, NextResponse } from "next/server";
import { stylists } from "@/data/stylists";
import { getAvailabilityForDate } from "@/lib/db";
import { isValidIsoDate } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date")?.trim() ?? "";
  const stylistId = searchParams.get("stylistId")?.trim() || "any";

  if (!isValidIsoDate(date)) {
    return NextResponse.json(
      { error: "A valid date query param (YYYY-MM-DD) is required." },
      { status: 400 }
    );
  }

  if (stylistId !== "any" && !stylists.some((s) => s.id === stylistId)) {
    return NextResponse.json({ error: "Unknown stylistId." }, { status: 400 });
  }

  try {
    const slots = getAvailabilityForDate(date, stylistId);
    return NextResponse.json({ date, stylistId, slots });
  } catch (err) {
    console.error("Failed to fetch availability:", err);
    return NextResponse.json(
      { error: "Could not load slot availability." },
      { status: 500 }
    );
  }
}
