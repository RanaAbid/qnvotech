"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useEffect, useState } from "react";
import { AnalyticsPageViews } from "@/components/Analytics";
import { CLARITY_PROJECT_ID } from "@/lib/analytics";
import { CONSENT_EVENT, readConsent, type ConsentChoice } from "@/lib/consent";

function loadClarity(nonce: string) {
  if (typeof document === "undefined") return;
  if (document.getElementById("microsoft-clarity")) return;

  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "script";
  link.href = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_PROJECT_ID)}`;
  document.head.appendChild(link);

  const script = document.createElement("script");
  script.id = "microsoft-clarity";
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_PROJECT_ID)}`;
  script.async = true;
  if (nonce) script.nonce = nonce;
  document.body.appendChild(script);
}

/**
 * Loads GA4 + Clarity only after the visitor accepts analytics cookies.
 * Essential-only / no choice → no measurement tags.
 */
export function ConsentAnalytics({ gaId }: { gaId: string }) {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [nonce, setNonce] = useState("");

  useEffect(() => {
    setChoice(readConsent());
    setNonce(document.body.dataset.cspNonce ?? "");
    const sync = () => setChoice(readConsent());
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  useEffect(() => {
    if (choice === "accepted") {
      loadClarity(nonce);
    }
  }, [choice, nonce]);

  if (choice !== "accepted" || !gaId) return null;

  return (
    <>
      <GoogleAnalytics gaId={gaId} nonce={nonce || undefined} />
      <AnalyticsPageViews gaId={gaId} />
    </>
  );
}
