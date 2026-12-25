"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_EVENT, readConsent, writeConsent, type ConsentChoice } from "@/lib/consent";

export function CookieConsent() {
  // Show on first paint so Speed Index is not delayed by a late banner mount.
  const [choice, setChoice] = useState<ConsentChoice | null>(null);

  useEffect(() => {
    const sync = () => {
      const next = readConsent();
      setChoice(next);
      document.documentElement.classList.toggle("qnvo-consent-set", next !== null);
    };
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    window.addEventListener("qnvo-open-cookie-preferences", sync);
    return () => {
      window.removeEventListener(CONSENT_EVENT, sync);
      window.removeEventListener("qnvo-open-cookie-preferences", sync);
    };
  }, []);

  if (choice === "accepted" || choice === "essential") {
    return null;
  }

  return (
    <div className="cookie-banner" role="dialog" aria-labelledby="cookie-banner-title" aria-describedby="cookie-banner-desc">
      <div className="cookie-banner__inner">
        <div className="cookie-banner__copy">
          <p id="cookie-banner-title" className="cookie-banner__title">
            Cookies on this site
          </p>
          <p id="cookie-banner-desc" className="cookie-banner__text">
            We use essential cookies to run the site securely. Optional analytics (Google Analytics and Microsoft Clarity)
            help us improve pages — only if you accept. Read the{" "}
            <Link href="/cookies/" className="qnvo-link qnvo-link--on-dark">
              Cookie Policy
            </Link>
            .
          </p>
        </div>
        <div className="cookie-banner__actions">
          <button
            type="button"
            className="btn btn-ghost cookie-banner__btn"
            onClick={() => {
              const previous = readConsent();
              writeConsent("essential");
              if (previous === "accepted") window.location.reload();
            }}
          >
            Essential only
          </button>
          <button type="button" className="btn btn-blue cookie-banner__btn" onClick={() => writeConsent("accepted")}>
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
