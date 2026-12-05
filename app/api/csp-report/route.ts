import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024;

export async function POST(request: Request) {
  const contentType = (request.headers.get("content-type") ?? "").toLowerCase();
  const allowed =
    contentType.includes("application/json") || contentType.includes("application/csp-report");
  if (!allowed) {
    return new NextResponse(null, { status: 415 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BYTES) {
    return new NextResponse(null, { status: 413 });
  }

  // Log only the report body — no request headers / IPs beyond the payload itself.
  console.info("[csp-report]", raw);
  return new NextResponse(null, { status: 204 });
}
