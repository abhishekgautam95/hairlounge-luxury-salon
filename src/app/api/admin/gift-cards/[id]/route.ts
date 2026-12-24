import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { deleteGiftCard, updateGiftCardStatus } from "@/lib/db";
import { isValidGiftCardStatus, parsePositiveIntId } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  const { id: rawId } = await context.params;
  const id = parsePositiveIntId(rawId);
  if (!id) {
    return NextResponse.json({ error: "Invalid gift card ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const status =
    body && typeof body === "object" ? (body as { status?: unknown }).status : undefined;
  if (!isValidGiftCardStatus(status)) {
    return NextResponse.json({ error: "Invalid gift card status." }, { status: 400 });
  }

  const updated = updateGiftCardStatus(id, status);
  if (!updated) {
    return NextResponse.json({ error: "Gift card not found." }, { status: 404 });
  }
  return NextResponse.json({ giftCard: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authError = await requireAdminApi();
  if (authError) return authError;

  const { id: rawId } = await context.params;
  const id = parsePositiveIntId(rawId);
  if (!id) {
    return NextResponse.json({ error: "Invalid gift card ID." }, { status: 400 });
  }

  const deleted = deleteGiftCard(id);
  if (!deleted) {
    return NextResponse.json({ error: "Gift card not found." }, { status: 404 });
  }
  return NextResponse.json({ deleted: true, id });
}
