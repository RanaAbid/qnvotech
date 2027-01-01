/** Browser storage key for cookie / analytics preference on qnvotech.com. */
export const CONSENT_STORAGE_KEY = "qnvo-cookie-consent-v1";

export type ConsentChoice = "accepted" | "essential";

export const CONSENT_EVENT = "qnvo-consent-change";

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "accepted" || value === "essential") return value;
  } catch {
    /* private mode / blocked storage */
  }
  return null;
}

type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

/** Consent Mode v2 update. Defaults stay denied until the visitor accepts analytics. */
export function updateConsentMode(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;
  const w = window as ConsentWindow;
  const analytics = choice === "accepted" ? "granted" : "denied";
  const payload = {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: analytics,
  };
  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", payload);
    return;
  }
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(["consent", "update", payload]);
}

export function writeConsent(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    /* ignore */
  }
  document.documentElement.classList.add("qnvo-consent-set");
  updateConsentMode(choice);
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function clearConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    /* ignore */
  }
  document.documentElement.classList.remove("qnvo-consent-set");
  updateConsentMode("essential");
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
