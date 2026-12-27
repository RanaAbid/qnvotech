"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useEffect } from "react";
import { analyticsHostAllowed } from "@/lib/analytics-host";

function linkLabel(anchor: HTMLAnchorElement): string {
  return (anchor.getAttribute("aria-label") || anchor.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
}

/** Record outbound and email link clicks after analytics consent. No form field values. */
export function AnalyticsClicks({ gaId }: { gaId: string }) {
  useEffect(() => {
    if (!gaId || !analyticsHostAllowed()) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      if (!href || href.startsWith("#")) return;

      try {
        const targetUrl = new URL(anchor.href, window.location.href);
        if (targetUrl.host === window.location.host) {
          const path = targetUrl.pathname.endsWith("/") ? targetUrl.pathname : `${targetUrl.pathname}/`;
          const ctaEvent =
            path === "/contact/"
              ? "contact_click"
              : path === "/book-consultation/"
                ? "book_consultation_click"
                : path === "/free-website-audit/"
                  ? "free_audit_click"
                  : path === "/pricing/"
                    ? "pricing_cta_click"
                    : null;
          if (ctaEvent) {
            sendGAEvent("event", ctaEvent, {
              page_location: window.location.href,
              send_to: gaId,
            });
          }
        }
      } catch {
        /* CTA tracking must not interrupt navigation. */
      }

      const mail = href.toLowerCase().startsWith("mailto:");
      let outbound = false;
      try {
        outbound = new URL(anchor.href, window.location.href).host !== window.location.host;
      } catch {
        outbound = false;
      }
      if (!mail && !outbound) return;

      try {
        sendGAEvent("event", "click", {
          link_url: mail ? "mailto" : anchor.href,
          link_text: linkLabel(anchor),
          outbound: true,
          send_to: gaId,
        });
      } catch {
        /* Click tracking must not interrupt navigation. */
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [gaId]);

  return null;
}
