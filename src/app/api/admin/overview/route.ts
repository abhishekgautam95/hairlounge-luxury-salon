import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { listAllAdminRecords } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const authError = await requireAdminApi();
  if (authError) return authError;

  try {
    const overview = listAllAdminRecords();
    return NextResponse.json(overview);
  } catch (err) {
    console.error("Admin overview error:", err);
    return NextResponse.json(
      { error: "Failed to load dashboard data." },
      { status: 500 }
    );
  }
}
