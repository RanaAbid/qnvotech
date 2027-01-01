"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useEffect } from "react";
import { analyticsHostAllowed } from "@/lib/analytics-host";

function pagePath(): string {
  const pathname = window.location.pathname || "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

function visibleLabel(element: Element): string {
  return (element.getAttribute("aria-label") || element.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
}

function contactChannel(href: string): "phone" | "email" | "whatsapp" | null {
  const lower = href.trim().toLowerCase();
  if (lower.startsWith("tel:")) return "phone";
  if (lower.startsWith("mailto:")) return "email";
  try {
    const host = new URL(href, window.location.href).hostname.toLowerCase();
    if (host === "wa.me" || host === "whatsapp.com" || host.endsWith(".whatsapp.com")) return "whatsapp";
  } catch {
    return null;
  }
  return null;
}

/** Destination without query, fragment, or contact PII. */
function safeLinkUrl(anchor: HTMLAnchorElement): string {
  const href = anchor.getAttribute("href") ?? "";
  const channel = contactChannel(href);
  if (channel === "email") return "mailto";
  if (channel === "phone") return "tel";
  try {
    const url = new URL(anchor.href, window.location.href);
    if (channel === "whatsapp") return `${url.protocol}//${url.hostname}`;
    return `${url.origin}${url.pathname}`;
  } catch {
    return "";
  }
}

function sendEvent(name: string, params: Record<string, string>, gaId: string) {
  sendGAEvent("event", name, { ...params, send_to: gaId });
}

/** One delegated listener for CTA and contact-channel events. Does not block navigation. */
export function AnalyticsClicks({ gaId }: { gaId: string }) {
  useEffect(() => {
    if (!gaId || !analyticsHostAllowed()) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      try {
        const cta = target.closest<HTMLElement>("[data-cta]");
        const ctaId = cta?.getAttribute("data-cta")?.trim() ?? "";
        if (cta && ctaId) {
          const link = cta instanceof HTMLAnchorElement ? cta : cta.querySelector("a");
          sendEvent(
            "cta_click",
            {
              cta_id: ctaId.slice(0, 60),
              cta_text: visibleLabel(cta),
              link_url: link instanceof HTMLAnchorElement ? safeLinkUrl(link) : "",
              page_path: pagePath(),
            },
            gaId,
          );
        }

        const anchor = target.closest("a");
        if (!anchor) return;
        const href = anchor.getAttribute("href") ?? "";
        if (!href || href.startsWith("#")) return;

        const channel = contactChannel(href);
        if (channel) {
          sendEvent(
            "contact_click",
            {
              contact_channel: channel,
              link_url: safeLinkUrl(anchor),
              page_path: pagePath(),
            },
            gaId,
          );
        }

        const targetUrl = new URL(anchor.href, window.location.href);
        if (targetUrl.host === window.location.host) {
          const path = targetUrl.pathname.endsWith("/") ? targetUrl.pathname : `${targetUrl.pathname}/`;
          const existingEvent =
            path === "/contact/"
              ? "contact_click"
              : path === "/book-consultation/"
                ? "book_consultation_click"
                : path === "/free-website-audit/"
                  ? "free_audit_click"
                  : path === "/pricing/"
                    ? "pricing_cta_click"
                    : null;
          if (existingEvent) {
            sendEvent(existingEvent, { page_path: pagePath() }, gaId);
          }
        }

        const mail = channel === "email";
        const outbound = targetUrl.host !== window.location.host;
        if (!mail && !outbound) return;

        sendEvent(
          "click",
          {
            link_url: mail ? "mailto" : safeLinkUrl(anchor),
            link_text: visibleLabel(anchor),
            outbound: "true",
            page_path: pagePath(),
          },
          gaId,
        );
      } catch {
        /* Click tracking must not interrupt navigation. */
      }
    };

    document.addEventListener("click", onClick, { passive: true });
    document.addEventListener("auxclick", onClick, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, [gaId]);

  return null;
}
