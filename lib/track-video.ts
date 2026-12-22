"use client";

import { resolveAnalyticsConfig } from "@/lib/analytics";
import { analyticsHostAllowed } from "@/lib/analytics-host";
import { readConsent } from "@/lib/consent";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

const fired = new Set<string>();

function onWatchPath(): boolean {
  const pathname = window.location.pathname || "/";
  return pathname === "/watch" || pathname === "/watch/";
}

function pushVideoEvent(name: "video_play" | "video_complete"): boolean {
  const payload = {
    video_title: "QNVO Technologies services film",
    page_path: "/watch/",
  };
  const w = window as AnalyticsWindow;
  if (typeof w.gtag === "function") {
    w.gtag("event", name, payload);
    return true;
  }
  if (!Array.isArray(w.dataLayer)) return false;
  const enqueue: (...args: unknown[]) => void = function enqueueVideoEvent() {
    w.dataLayer!.push(arguments);
  };
  enqueue("event", name, payload);
  return true;
}

/**
 * GA4 film events for /watch/ only.
 * Same gates as generate_lead: production host + analytics consent.
 * Each event fires once per page lifetime.
 */
export function trackWatchVideoEvent(name: "video_play" | "video_complete"): void {
  try {
    if (typeof window === "undefined") return;
    if (!onWatchPath()) return;
    if (!analyticsHostAllowed()) return;
    if (readConsent() !== "accepted") return;

    const config = resolveAnalyticsConfig();
    if (config.disabled || !config.gaId) return;
    if (fired.has(name)) return;
    fired.add(name);

    const tryPush = (attemptsLeft: number) => {
      if (pushVideoEvent(name)) return;
      if (attemptsLeft <= 0) {
        fired.delete(name);
        return;
      }
      window.setTimeout(() => tryPush(attemptsLeft - 1), 100);
    };

    tryPush(20);
  } catch {
    /* Tracking must never break playback. */
  }
}
