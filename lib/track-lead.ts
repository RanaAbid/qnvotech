"use client";

import { resolveAnalyticsConfig } from "@/lib/analytics";
import { analyticsHostAllowed } from "@/lib/analytics-host";
import { readConsent } from "@/lib/consent";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

const LEAD_DEDUPE_MS = 5000;
const recentlyFiredLeads = new Map<string, number>();

function currentPagePath(): string {
  const pathname = window.location.pathname || "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

/**
 * Push GA4 `generate_lead` the same way gtag does: prefer `window.gtag` when
 * present, otherwise enqueue the Arguments object on `dataLayer`.
 */
function pushGenerateLead(payload: { form_name: string; page_path: string }): boolean {
  const w = window as AnalyticsWindow;
  if (typeof w.gtag === "function") {
    w.gtag("event", "generate_lead", payload);
    return true;
  }
  if (!Array.isArray(w.dataLayer)) return false;
  const enqueue: (...args: unknown[]) => void = function enqueueGenerateLead() {
    w.dataLayer!.push(arguments);
  };
  enqueue("event", "generate_lead", payload);
  return true;
}

/**
 * Fire GA4 `generate_lead` after a confirmed form success.
 * Same consent gate as GA: analytics cookies accepted, measurement enabled.
 * Payload is form_name + page_path only — no PII. Duplicate calls for the
 * same form on the same path are ignored for a few seconds.
 *
 * Kept out of `lib/analytics.ts` because the root layout loads a tree-shaken
 * client copy of that module first; form imports would otherwise see
 * `trackLeadFormSubmit` as undefined and never send the event.
 */
export function trackLeadFormSubmit(formName: string): void {
  try {
    if (typeof window === "undefined") return;
    if (!analyticsHostAllowed()) return;
    if (readConsent() !== "accepted") return;

    const config = resolveAnalyticsConfig();
    if (config.disabled || !config.gaId) return;

    const form_name = formName.trim();
    if (!form_name) return;

    const page_path = currentPagePath();
    const key = `${form_name}|${page_path}`;
    const now = Date.now();
    const last = recentlyFiredLeads.get(key) ?? 0;
    if (now - last < LEAD_DEDUPE_MS) return;
    recentlyFiredLeads.set(key, now);

    const payload = { form_name, page_path };

    const tryPush = (attemptsLeft: number) => {
      if (pushGenerateLead(payload)) return;
      if (attemptsLeft <= 0) {
        recentlyFiredLeads.delete(key);
        return;
      }
      window.setTimeout(() => tryPush(attemptsLeft - 1), 100);
    };

    tryPush(20);
  } catch {
    /* Tracking must never break a successful form submit. */
  }
}
