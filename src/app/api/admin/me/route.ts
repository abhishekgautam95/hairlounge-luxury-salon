import { NextResponse } from "next/server";
import { getAdminConfig, isAdminAuthenticated } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const { configured } = getAdminConfig();
  if (!configured) {
    return NextResponse.json(
      { authenticated: false, configured: false },
      { status: 503 }
    );
  }
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json(
    { authenticated, configured: true },
    { status: authenticated ? 200 : 401 }
  );
}
