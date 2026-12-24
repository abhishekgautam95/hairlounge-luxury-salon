import { NextRequest, NextResponse } from "next/server";
import { SlotConflictError, createBooking } from "@/lib/db";
import { validateBookingInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = validateBookingInput(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const booking = createBooking(parsed.data);
    return NextResponse.json(
      {
        reference: booking.reference,
        estimatedTotal: booking.estimatedTotal,
        durationMinutes: booking.durationMinutes,
        status: booking.status,
        booking,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof SlotConflictError) {
      return NextResponse.json({ error: err.message }, { status: 409 });
    }
    console.error("Booking creation failed:", err);
    return NextResponse.json(
      { error: "Unable to save your booking right now. Please try again." },
      { status: 500 }
    );
  }
}
