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

export function writeConsent(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    /* ignore */
  }
  document.documentElement.classList.add("qnvo-consent-set");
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
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
