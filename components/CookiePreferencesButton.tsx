"use client";

import { clearConsent } from "@/lib/consent";

/** Footer / policy control to reopen the cookie banner. */
export function CookiePreferencesButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className || "qnvo-link qnvo-link--on-dark cookie-prefs-btn"}
      onClick={() => {
        clearConsent();
        window.dispatchEvent(new Event("qnvo-open-cookie-preferences"));
      }}
    >
      Cookie preferences
    </button>
  );
}
