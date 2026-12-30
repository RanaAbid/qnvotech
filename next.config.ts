import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value:
      "accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(self), fullscreen=(self), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(self), publickey-credentials-get=(), screen-wake-lock=(), usb=(), web-share=(), interest-cohort=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  // Self-contained server bundle (.next/standalone) for cPanel / Passenger hosting.
  output: "standalone",
  trailingSlash: true,
  // Next's built-in slash redirect runs before middleware and would turn
  // /services/free-website-audit into a 308 before the legacy 301 can run.
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Hide the bottom-left Next.js "Issue" / portal badge in local dev UI.
  devIndicators: false,
  // Local preview often opens via 127.0.0.1 while the app listens on localhost (and vice versa).
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Root layout calls headers() for CSP nonces, so App Router streams metadata into <body>
  // and relocates it with a client script. Googlebot is NOT in Next's default HTML-limited
  // list, which left GSC with user-declared canonical = None. Match every UA so title,
  // description, canonical, and OG/Twitter are always in the initial <head> (no relocation).
  // Replaces the default list entirely — see next.config docs for htmlLimitedBots.
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
    // Cap at 1200: heroes/products use static PictureFill, not the optimizer.
    // Dropping 1920 avoids sharp generating huge on-demand variants on shared hosting.
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    optimizePackageImports: ["zod", "sweetalert2"],
  },
  // Route handlers read these files with a runtime path. Trace them into standalone.
  outputFileTracingIncludes: {
    "/*": ["./content/public-root/**/*"],
  },
  // Path redirects live in middleware (`legacyRedirectPath`) so a wrong host
  // can 301 to https://qnvotech.com + the final path in one hop. next.config
  // redirects run first and would emit a relative Location on www/http.
  async headers() {
    const headers = [...securityHeaders];
    if (process.env.NODE_ENV === "production") {
      // preload omitted until the owner confirms HSTS preload submission.
      headers.push({
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
      });
    }
    const immutable = [
      { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ...headers,
    ];
    const day = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }, ...headers];
    const videoLong = [{ key: "Cache-Control", value: "public, max-age=31536000" }, ...headers];
    const captions = [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }, ...headers];
    const html = [
      { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
      // Don't let LiteSpeed keep serving the previous HTML after a deploy.
      { key: "X-LiteSpeed-Cache-Control", value: "no-cache" },
      ...headers,
    ];

    // More specific Cache-Control rules come after `/:path*` so they win when Next serves the file.
    // LiteSpeed may still serve /images, /icons and /_next/static directly — see public/images|icons/.htaccess and cpanel-root.htaccess / cpanel-next-static.htaccess.
    return [
      { source: "/:path*", headers: html },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }, ...headers],
      },
      { source: "/images/:path*", headers: immutable },
      { source: "/team/:path*", headers: immutable },
      { source: "/logo/:path*", headers: immutable },
      { source: "/videos/:path*.mp4", headers: videoLong },
      { source: "/videos/:path*.vtt", headers: captions },
      { source: "/icons/:path*", headers: immutable },
      { source: "/favicon.ico", headers: immutable },
      { source: "/favicon-16x16.png", headers: immutable },
      { source: "/favicon-32x32.png", headers: immutable },
      { source: "/favicon-48x48.png", headers: immutable },
      { source: "/apple-touch-icon.png", headers: immutable },
      { source: "/android-chrome-192x192.png", headers: immutable },
      { source: "/android-chrome-512x512.png", headers: immutable },
      { source: "/og-default.png", headers: day },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          ...headers,
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          ...headers,
        ],
      },
      // Dev chunks keep stable names such as app/page.js. Immutable caching there
      // leaves the browser on a stale client bundle after a local edit.
      ...(process.env.NODE_ENV === "production"
        ? [{ source: "/_next/static/:path*", headers: immutable }]
        : []),
      {
        source: "/.well-known/ard.json",
        headers: [
          { key: "Content-Type", value: "application/json; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          ...headers,
        ],
      },
      {
        source: "/.well-known/ai-catalog.json",
        headers: [
          { key: "Content-Type", value: "application/json; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          ...headers,
        ],
      },
    ];
  },
};

export default nextConfig;
