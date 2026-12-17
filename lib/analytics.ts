/**
 * Analytics IDs for the public site.
 * NEXT_PUBLIC_* values are baked at build time. Empty/invalid env values
 * fall back to these defaults so production never ships with a blank tag.
 * Set NEXT_PUBLIC_ANALYTICS_DISABLED=1 to turn measurement off entirely.
 *
 * GTM was removed (2026-12-05): the previous container was not owned by
 * qnvotech and double-tagged an inaccessible GA property. Measurement is GA4-only.
 */

import { readConsent } from "@/lib/consent";

/** GA4 property "QNVO Technologies" (owner Measurement ID). */
export const DEFAULT_GA_MEASUREMENT_ID = "G-74RGST97D7";

/** Microsoft Clarity project "QNVO Technologies" for qnvotech.com (created 2026-12-05). */
export const CLARITY_PROJECT_ID = "zobhqmddq8";

const GA_PATTERN = /^G-[A-Z0-9]{4,32}$/;

export type AnalyticsConfig = {
  disabled: boolean;
  gaId: string;
  /** Primary measurement id used for install detection / page views. */
  primaryId: string;
};

function pickId(envValue: string | undefined, fallback: string, pattern: RegExp): string {
  const trimmed = envValue?.trim() ?? "";
  if (trimmed && pattern.test(trimmed)) return trimmed;
  return fallback;
}

export function resolveAnalyticsConfig(): AnalyticsConfig {
  const disabled =
    process.env.NEXT_PUBLIC_ANALYTICS_DISABLED === "1" ||
    process.env.NEXT_PUBLIC_ANALYTICS_DISABLED?.toLowerCase() === "true";

  if (disabled) {
    return { disabled: true, gaId: "", primaryId: "" };
  }

  const gaId = pickId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, DEFAULT_GA_MEASUREMENT_ID, GA_PATTERN);

  return {
    disabled: false,
    gaId,
    primaryId: gaId,
  };
}

export function isGaId(id: string): boolean {
  return GA_PATTERN.test(id);
}

/**
 * Fire a GA4 lead event after a successful form submit — only when analytics
 * consent is accepted and gtag is present. No-op otherwise.
 */
export function trackLeadFormSubmit(formId: string): void {
  if (typeof window === "undefined") return;
  if (readConsent() !== "accepted") return;
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") return;
  w.gtag("event", "generate_lead", { form_id: formId });
}
