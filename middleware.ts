import { NextRequest, NextResponse } from "next/server";
import { legacyRedirectPath } from "@/lib/legacy-redirects";

function contentSecurityPolicy(nonce: string, isLocal: boolean, mode: "enforce" | "report"): string {
  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    "https://challenges.cloudflare.com",
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://*.clarity.ms",
    "https://c.bing.com",
  ];
  if (process.env.NODE_ENV !== "production") scriptSrc.push("'unsafe-eval'");

  // Enforce keeps style unsafe-inline (SweetAlert2 + React style attrs). Report-Only
  // drops it so violations can be collected before a stricter enforce pass.
  const styleSrc = mode === "enforce" ? "style-src 'self' 'unsafe-inline'" : "style-src 'self'";

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc.join(" ")}`,
    "script-src-attr 'none'",
    styleSrc,
    // GA4 + Clarity pixels (c.clarity.ms/c.gif) and Bing helper hosts used by Clarity.
    "img-src 'self' blob: data: https://www.google-analytics.com https://www.googletagmanager.com https://*.google-analytics.com https://*.googletagmanager.com https://*.analytics.google.com https://*.clarity.ms https://clarity.ms https://c.bing.com https://*.bing.com https://cdn.techbehemoths.com",
    "font-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "frame-src https://challenges.cloudflare.com",
    "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://region1.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://*.clarity.ms https://clarity.ms https://c.bing.com https://*.bing.com",
    "manifest-src 'self'",
    "worker-src 'self'",
    "media-src 'self'",
  ];
  // Enforce only — Report-Only must not include upgrade-insecure-requests (Lighthouse Best Practices).
  if (!isLocal && mode === "enforce") directives.push("upgrade-insecure-requests");
  directives.push("report-uri /api/csp-report");
  return directives.join("; ");
}

function needsTrailingSlash(pathname: string): boolean {
  if (pathname === "/" || pathname.endsWith("/")) return false;
  if (pathname.startsWith("/_next") || pathname.startsWith("/api")) return false;
  const last = pathname.split("/").pop() ?? "";
  return !last.includes(".");
}

export function middleware(request: NextRequest) {
  const host = request.nextUrl.hostname;
  const isLocal = host === "localhost" || host === "127.0.0.1";

  // Canonical host + HTTPS: apex https://qnvotech.com (no www, no plain HTTP).
  // Legacy .html and mistyped paths 301 in the same hop when the host is also wrong.
  // Skip host forcing on loopback so local `next start` is not forced onto broken https://localhost.
  const { pathname, search } = request.nextUrl;
  const legacyPath = legacyRedirectPath(pathname);
  if (!isLocal) {
    const rawHost = (request.headers.get("host") ?? request.nextUrl.host).split(":")[0].toLowerCase();
    const proto = request.headers.get("x-forwarded-proto");
    const needsHttps = proto === "http";
    const needsApex = rawHost === "www.qnvotech.com";
    if (needsHttps || needsApex || legacyPath) {
      let destination = legacyPath ?? pathname;
      if (!legacyPath && needsTrailingSlash(destination)) destination = `${destination}/`;
      return NextResponse.redirect(`https://qnvotech.com${destination}${search}`, 301);
    }
  } else if (legacyPath) {
    return NextResponse.redirect(new URL(`${legacyPath}${search}`, request.url), 301);
  }

  // trailingSlash stays on, but Next's own slash redirect is skipped so legacy
  // paths can 301 in one hop. Page URLs without a trailing slash still 308 here.
  if (needsTrailingSlash(pathname)) {
    const slashPath = `${pathname}/`;
    if (!isLocal) {
      return NextResponse.redirect(`https://qnvotech.com${slashPath}${search}`, 308);
    }
    return NextResponse.redirect(new URL(`${slashPath}${search}`, request.url), 308);
  }

  const nonce = btoa(crypto.randomUUID());
  const policy = contentSecurityPolicy(nonce, isLocal, "enforce");
  const reportOnly = contentSecurityPolicy(nonce, isLocal, "report");
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", policy);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", policy);
  // Stricter policy in report-only: collect style/script violations without breaking pages.
  response.headers.set("Content-Security-Policy-Report-Only", reportOnly);
  return response;
}

export const config = {
  matcher: [
    {
      source:
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:avif|webp|png|jpe?g|gif|svg|ico|txt|xml|webmanifest|woff2?|mp4|webm)$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
