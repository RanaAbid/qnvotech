"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";

function sendPageView(url: string, gaId: string) {
  // GTM (and other dataLayer listeners) can use this custom event.
  const dataLayer = (window as Window & { dataLayer?: object[] }).dataLayer;
  dataLayer?.push({
    event: "qnvo_page_view",
    page_path: url,
  });

  // App Router client navigations — initial page_view comes from <GoogleAnalytics> gtag config.
  if (gaId) {
    sendGAEvent("event", "page_view", {
      page_path: url,
      send_to: gaId,
    });
  }
}

function AnalyticsRouteListener({ gaId }: { gaId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const skipInitial = useRef(true);

  useEffect(() => {
    // First mount: GoogleAnalytics already sent page_view via gtag('config').
    if (skipInitial.current) {
      skipInitial.current = false;
      return;
    }
    const query = searchParams?.toString();
    const url = query ? `${pathname}?${query}` : pathname;
    sendPageView(url, gaId);
  }, [pathname, searchParams, gaId]);

  return null;
}

/** Fires a page_view on App Router client navigations (skips the first load). */
export function AnalyticsPageViews({ gaId = "" }: { gaId?: string }) {
  return (
    <Suspense fallback={null}>
      <AnalyticsRouteListener gaId={gaId} />
    </Suspense>
  );
}
