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
  async redirects() {
    return [
      { source: "/privacy-policy", destination: "/privacy/", statusCode: 301 },
      { source: "/privacy-policy/", destination: "/privacy/", statusCode: 301 },
      { source: "/terms-of-use", destination: "/terms/", statusCode: 301 },
      { source: "/terms-of-use/", destination: "/terms/", statusCode: 301 },
      { source: "/accessibility-statement", destination: "/accessibility/", statusCode: 301 },
      { source: "/accessibility-statement/", destination: "/accessibility/", statusCode: 301 },
      { source: "/cookie-policy", destination: "/cookies/", statusCode: 301 },
      { source: "/cookie-policy/", destination: "/cookies/", statusCode: 301 },
      { source: "/cookies-policy", destination: "/cookies/", statusCode: 301 },
      { source: "/cookies-policy/", destination: "/cookies/", statusCode: 301 },
      { source: "/security.txt", destination: "/.well-known/security.txt", statusCode: 301 },
      { source: "/process", destination: "/how-we-deliver/", statusCode: 301 },
      { source: "/process/", destination: "/how-we-deliver/", statusCode: 301 },
      { source: "/services/ai-agents", destination: "/services/ai-agent-development/", statusCode: 301 },
      { source: "/services/ai-agents/", destination: "/services/ai-agent-development/", statusCode: 301 },
      // GSC impressions on a removed ERP slug (live page is erp-solutions)
      { source: "/services/erp-development", destination: "/services/erp-solutions/", statusCode: 301 },
      { source: "/services/erp-development/", destination: "/services/erp-solutions/", statusCode: 301 },
      { source: "/services/ai-automation-services", destination: "/services/ai-automation/", statusCode: 301 },
      { source: "/services/ai-automation-services/", destination: "/services/ai-automation/", statusCode: 301 },
      { source: "/services/web-development-services", destination: "/services/web-development/", statusCode: 301 },
      { source: "/services/web-development-services/", destination: "/services/web-development/", statusCode: 301 },
      { source: "/services/custom-software-development", destination: "/services/enterprise-software-development/", statusCode: 301 },
      { source: "/services/custom-software-development/", destination: "/services/enterprise-software-development/", statusCode: 301 },
      { source: "/services/technical-seo-audit", destination: "/services/technical-seo/", statusCode: 301 },
      { source: "/services/technical-seo-audit/", destination: "/services/technical-seo/", statusCode: 301 },
      // Legacy .html URLs (Search Console 404s). Middleware also 301s these in one hop.
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/about.html", destination: "/about/", statusCode: 301 },
      { source: "/contact.html", destination: "/contact/", statusCode: 301 },
      { source: "/insights.html", destination: "/insights/", statusCode: 301 },
      { source: "/services.html", destination: "/services/", statusCode: 301 },
      { source: "/services/calling-agent.html", destination: "/services/ai-agent-development/", statusCode: 301 },
      { source: "/services/websites.html", destination: "/services/web-development/", statusCode: 301 },
      { source: "/services/automation.html", destination: "/services/ai-automation/", statusCode: 301 },
      { source: "/services/free-website-audit", destination: "/free-website-audit/", statusCode: 301 },
      { source: "/services/free-website-audit/", destination: "/free-website-audit/", statusCode: 301 },
      { source: "/services/saas-product-development", destination: "/services/saas-development/", statusCode: 301 },
      { source: "/services/saas-product-development/", destination: "/services/saas-development/", statusCode: 301 },
      // Product slug rebrand: ayro* → qnvo*
      { source: "/products/ayrochat", destination: "/products/qnvochat/", statusCode: 301 },
      { source: "/products/ayrochat/", destination: "/products/qnvochat/", statusCode: 301 },
      { source: "/products/ayrolink", destination: "/products/qnvolink/", statusCode: 301 },
      { source: "/products/ayrolink/", destination: "/products/qnvolink/", statusCode: 301 },
      { source: "/products/ayrovoice", destination: "/products/qnvovoice/", statusCode: 301 },
      { source: "/products/ayrovoice/", destination: "/products/qnvovoice/", statusCode: 301 },
    ];
  },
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
      { source: "/_next/static/:path*", headers: immutable },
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
