import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { headers } from "next/headers";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BackToTop } from "@/components/Motion";
import { StructuredData } from "@/components/JsonLd";
import { SkipLink } from "@/components/ui";
import { DEFAULT_GA_MEASUREMENT_ID, resolveAnalyticsConfig } from "@/lib/analytics";
import { organizationNode, professionalServiceNode, websiteNode } from "@/lib/seo";
import { absoluteUrl, companyName, defaultDescription, siteUrl } from "@/lib/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  // 800 is used by display kickers/titles in globals.css
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  // optional avoids late LCP from font swaps under slow networks / lab throttle
  display: "optional",
  preload: true,
  adjustFontFallback: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "optional",
  preload: true,
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  themeColor: "#02285F",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI, Web Development & Technical SEO | QNVO Technologies",
    template: "%s",
  },
  description: defaultDescription,
  // No root canonical — each indexable page sets a self-referencing canonical via
  // pageMetadata / generateMetadata. Keeping a home canonical here would inherit onto
  // 404/not-found responses.
  applicationName: companyName,
  authors: [{ name: companyName, url: absoluteUrl("/") }],
  creator: companyName,
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "AI, Web Development & Technical SEO | QNVO Technologies",
    description: defaultDescription,
    url: absoluteUrl("/"),
    siteName: companyName,
    type: "website",
    locale: "en_US",
    images: [{ url: `${siteUrl}/og-default.png`, width: 1200, height: 630, alt: "QNVO Technologies wordmark" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI, Web Development & Technical SEO | QNVO Technologies",
    description: defaultDescription,
    images: [`${siteUrl}/og-default.png`],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? "";
  const analytics = resolveAnalyticsConfig();
  const { disabled } = analytics;
  // Owner Measurement ID. Prefer resolved env, fall back to the published default.
  const gaId = analytics.gaId || DEFAULT_GA_MEASUREMENT_ID;

  // Browsers strip `nonce` from the DOM after applying CSP. That makes React see a
  // server/client attribute mismatch on hydration — suppress those false warnings.
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`} suppressHydrationWarning>
      {/* Explicit <head> so sitewide JSON-LD is in the initial document head (Metadata API
          does not cover application/ld+json). Page title/canonical/OG still come from Metadata. */}
      <head>
        <StructuredData data={[organizationNode(), websiteNode(), professionalServiceNode()]} />
      </head>
      <body data-csp-nonce={nonce} className="bg-offwhite font-sans text-slate antialiased" suppressHydrationWarning>
        {/* Keeps the menu button on the right if the stylesheet request fails (live hard refresh). */}
        <style
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html:
              "@media (max-width:1099px){.site-nav-bar{position:relative}.site-nav-desktop{display:none!important}.site-nav-inner{display:flex!important;align-items:center;width:100%;min-height:4rem;padding-right:4.25rem}.site-nav-actions{position:absolute!important;right:1rem;top:50%;z-index:5;transform:translateY(-50%);margin:0!important}.site-topline-inner{display:flex;flex-direction:column;align-items:flex-start;gap:.12rem}.site-topline-inner p{flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}}",
          }}
        />
        <div className="flex min-h-screen flex-col">
          <SkipLink />
          <Header />
          <main id="main-content" tabIndex={-1} className="main-content flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <BackToTop />
        <CookieConsent />
        {/* GA4 + Clarity load only after analytics cookie consent (see Cookie Policy). */}
        {!disabled ? <ConsentAnalytics gaId={gaId} nonce={nonce} /> : null}
      </body>
    </html>
  );
}
