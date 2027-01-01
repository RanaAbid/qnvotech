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
    "connect-src 'self' https://challenges.cloudflare.com https://www.google.com https://www.google-analytics.com https://region1.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://*.clarity.ms https://clarity.ms https://c.bing.com https://*.bing.com",
    "manifest-src 'self'",
    "worker-src 'self'",
    "media-src 'self'",
  ];
  // Enforce only — Report-Only must not include upgrade-insecure-requests (Lighthouse Best Practices).
  if (!isLocal && mode === "enforce") directives.push("upgrade-insecure-requests");
  // Report-Only still flags inline style attributes used by React. Posting each one
  // floods /api/csp-report and inflates main-thread work during first paint.
  if (mode === "enforce") directives.push("report-uri /api/csp-report");
  return directives.join("; ");
}

function needsTrailingSlash(pathname: string): boolean {
  if (pathname === "/" || pathname.endsWith("/")) return false;
  if (pathname.startsWith("/_next") || pathname.startsWith("/api")) return false;
  const last = pathname.split("/").pop() ?? "";
  return !last.includes(".");
}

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

function isStaticAssetPath(pathname: string): boolean {
  if (pathname.startsWith("/_next/static") || pathname.startsWith("/_next/image")) return true;
  if (pathname === "/favicon.ico") return true;
  return /\.(?:avif|webp|png|jpe?g|gif|svg|ico|txt|xml|webmanifest|woff2?|mp4|webm)$/i.test(pathname);
}

/** Public paths are lowercase. Hashed Next assets and API routes stay case-sensitive. */
function lowercasePublicPath(pathname: string): string {
  if (pathname.startsWith("/_next") || pathname.startsWith("/api")) return pathname;
  return pathname.toLowerCase();
}

export function middleware(request: NextRequest) {
  const rawHost = requestHost(request);
  const isLocal = rawHost === "localhost" || rawHost === "127.0.0.1";

  // Canonical host + HTTPS: apex https://qnvotech.com (no www, no plain HTTP).
  // Runs for HTML, robots.txt, sitemap.xml, and public files when the request reaches Node.
  // Skip host forcing on loopback so local `next start` is not forced onto broken https://localhost.
  const { pathname, search } = request.nextUrl;
  const canonicalPath = lowercasePublicPath(pathname);
  const legacyPath = legacyRedirectPath(canonicalPath);
  const needsLowercase = canonicalPath !== pathname;
  if (!isLocal) {
    const needsHttps = requestIsHttp(request);
    const needsApex = rawHost === "www.qnvotech.com";
    if (needsHttps || needsApex || legacyPath || needsLowercase) {
      let destination = legacyPath ?? canonicalPath;
      if (!legacyPath && needsTrailingSlash(destination)) destination = `${destination}/`;
      return NextResponse.redirect(`https://qnvotech.com${destination}${search}`, 301);
    }
  } else if (legacyPath || needsLowercase) {
    let destination = legacyPath ?? canonicalPath;
    if (!legacyPath && needsTrailingSlash(destination)) destination = `${destination}/`;
    return NextResponse.redirect(new URL(`${destination}${search}`, request.url), 301);
  }

  // Host is already canonical. Static files, robots, sitemap, and APIs skip HTML CSP/nonces.
  if (pathname.startsWith("/api") || isStaticAssetPath(pathname)) {
    return NextResponse.next();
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
    // public/ files can skip the default extension matcher. Name the root files
    // so www/http still reach the canonical host redirect. Folder assets stay out.
    "/favicon.ico",
    "/favicon-16x16.png",
    "/favicon-32x32.png",
    "/favicon-48x48.png",
    "/apple-touch-icon.png",
    "/android-chrome-192x192.png",
    "/android-chrome-512x512.png",
    "/og-default.png",
    "/llms.txt",
    "/llms-full.txt",
    "/robots.txt",
    "/sitemap.xml",
    "/manifest.webmanifest",
    "/ebcd18246bbd00a95fcbc2f4db3c7d17.txt",
    {
      source: "/:path*",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
