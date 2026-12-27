import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";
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

// Self-hosted latin files so `next build` does not fetch fonts from Google.
const sora = localFont({
  src: "./fonts/sora-latin.woff2",
  weight: "600 800",
  variable: "--font-sora",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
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
    default: "Custom Software Development Company | QNVO Technologies",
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
    title: "Custom Software Development Company | QNVO Technologies",
    description: defaultDescription,
    url: absoluteUrl("/"),
    siteName: companyName,
    type: "website",
    locale: "en_US",
    images: [{ url: `${siteUrl}/og-default.png`, width: 1200, height: 630, alt: "QNVO Technologies wordmark" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Software Development Company | QNVO Technologies",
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
  const consentBootScript = `(function(){try{window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=window.gtag||gtag;gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",functionality_storage:"granted",security_storage:"granted",wait_for_update:500});var v=localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});if(v==="accepted"){gtag("consent","update",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});document.documentElement.classList.add("qnvo-consent-set");}else if(v==="essential"){document.documentElement.classList.add("qnvo-consent-set");}}catch(e){}})();`;

  // Browsers strip `nonce` from the DOM after applying CSP. That makes React see a
  // server/client attribute mismatch on hydration — suppress those false warnings.
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`} suppressHydrationWarning>
      {/* Explicit <head> so sitewide JSON-LD is in the initial document head (Metadata API
          does not cover application/ld+json). Page title/canonical/OG still come from Metadata. */}
      <head>
        <script
          {...(nonce ? { nonce } : {})}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: consentBootScript }}
        />
        <StructuredData data={[organizationNode(), websiteNode(), professionalServiceNode()]} />
      </head>
      <body data-csp-nonce={nonce} className="bg-offwhite font-sans text-slate antialiased" suppressHydrationWarning>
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
