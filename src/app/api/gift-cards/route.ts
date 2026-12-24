import { NextRequest, NextResponse } from "next/server";
import { createGiftCard } from "@/lib/db";
import { validateGiftCardInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = validateGiftCardInput(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const giftCard = createGiftCard(parsed.data);
    return NextResponse.json(
      {
        reference: giftCard.reference,
        amount: giftCard.amount,
        status: giftCard.status,
        giftCard,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Gift card creation failed:", err);
    return NextResponse.json(
      { error: "Unable to create your voucher right now. Please try again." },
      { status: 500 }
    );
  }
}
