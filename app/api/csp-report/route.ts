import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024;

export async function POST(request: Request) {
  const contentType = (request.headers.get("content-type") ?? "").toLowerCase();
  const allowed =
    !contentType ||
    contentType.includes("application/json") ||
    contentType.includes("application/csp-report") ||
    contentType.includes("application/reports+json");
  if (!allowed) {
    // Always 204 for browsers — a 415 here shows up as noisy net::ERR_FAILED in DevTools.
    return new NextResponse(null, { status: 204 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BYTES) {
    return new NextResponse(null, { status: 204 });
  }

  // Log only the report body — no request headers / IPs beyond the payload itself.
  if (raw.trim()) console.info("[csp-report]", raw);
  return new NextResponse(null, { status: 204 });
}
