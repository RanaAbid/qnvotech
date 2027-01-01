"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useEffect, useState } from "react";
import { AnalyticsClicks } from "@/components/AnalyticsClicks";
import { AnalyticsPageViews } from "@/components/Analytics";
import { CLARITY_PROJECT_ID } from "@/lib/analytics";
import { analyticsHostAllowed } from "@/lib/analytics-host";
import { CONSENT_EVENT, readConsent, type ConsentChoice } from "@/lib/consent";

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

/**
 * Inject Microsoft Clarity after consent.
 *
 * Under CSP `strict-dynamic`, a parser/useEffect-created external <script src>
 * is blocked unless it carries the per-request nonce. The official Clarity
 * bootstrap is an inline script: with the same nonce it becomes trusted, and
 * the child tag it inserts (clarity.ms/tag/…) inherits that trust.
 */
function loadClarity(nonce: string) {
  if (typeof document === "undefined") return;
  if (!nonce) return;
  if (document.getElementById("microsoft-clarity")) return;

  const script = document.createElement("script");
  script.id = "microsoft-clarity";
  script.async = true;
  // Set both IDL and content attribute — CSP checks the nonce before insert.
  script.nonce = nonce;
  script.setAttribute("nonce", nonce);
  script.text = `(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script",${JSON.stringify(CLARITY_PROJECT_ID)});`;
  document.head.appendChild(script);
  window.clarity?.("consent");
}

/**
 * Loads GA4 + Clarity only after the visitor accepts analytics cookies.
 * Essential-only / no choice → no measurement tags.
 */
export function ConsentAnalytics({ gaId, nonce: layoutNonce = "" }: { gaId: string; nonce?: string }) {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [hostAllowed, setHostAllowed] = useState(false);
  // Prefer the layout prop (always available). Fall back to data-csp-nonce if needed.
  const [nonce, setNonce] = useState(layoutNonce);

  useEffect(() => {
    setHostAllowed(analyticsHostAllowed());
    setChoice(readConsent());
    const fromDom = document.body.dataset.cspNonce ?? "";
    setNonce(layoutNonce || fromDom);
    const sync = () => {
      const next = readConsent();
      setChoice(next);
      if (next !== "accepted") window.clarity?.("consent", false);
    };
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, [layoutNonce]);

  useEffect(() => {
    if (hostAllowed && choice === "accepted" && nonce) {
      loadClarity(nonce);
    }
  }, [choice, hostAllowed, nonce]);

  if (!hostAllowed || choice !== "accepted" || !gaId) return null;

  return (
    <>
      <GoogleAnalytics gaId={gaId} nonce={nonce || undefined} />
      <AnalyticsPageViews gaId={gaId} />
      <AnalyticsClicks gaId={gaId} />
    </>
  );
}
