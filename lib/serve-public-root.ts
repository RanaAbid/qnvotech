import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NextRequest, NextResponse } from "next/server";

const PUBLIC_ROOT = join(process.cwd(), "content", "public-root");

function requestHost(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  return (forwarded || request.headers.get("host") || request.nextUrl.host).split(":")[0].trim().toLowerCase();
}

function requestIsHttp(request: NextRequest): boolean {
  const forwarded = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  if (forwarded) return forwarded === "http";
  const ssl = request.headers.get("x-forwarded-ssl")?.trim().toLowerCase();
  if (ssl === "on") return false;
  return request.nextUrl.protocol === "http:";
}

/** Single-hop canonical redirect for root files that LiteSpeed used to serve from disk. */
export function canonicalPublicRootRedirect(request: NextRequest): NextResponse | null {
  const host = requestHost(request);
  if (host === "localhost" || host === "127.0.0.1") return null;
  if (host === "www.qnvotech.com" || requestIsHttp(request)) {
    const { pathname, search } = request.nextUrl;
    return NextResponse.redirect(`https://qnvotech.com${pathname}${search}`, 301);
  }
  return null;
}

export function servePublicRootFile(
  request: NextRequest,
  filename: string,
  contentType: string,
  cacheControl: string,
): NextResponse {
  const redirect = canonicalPublicRootRedirect(request);
  if (redirect) return redirect;
  const body = readFileSync(join(PUBLIC_ROOT, filename));
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": cacheControl,
    },
  });
}
