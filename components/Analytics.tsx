"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { analyticsHostAllowed } from "@/lib/analytics-host";

function sendPageView(url: string, gaId: string) {
  // App Router client navigations — initial page_view comes from <GoogleAnalytics> gtag config.
  if (gaId && analyticsHostAllowed()) {
    sendGAEvent("event", "page_view", {
      page_path: url,
      send_to: gaId,
    });
  }
}

function AnalyticsRouteListener({ gaId }: { gaId: string }) {
  const pathname = usePathname();
  const skipInitial = useRef(true);

  useEffect(() => {
    // First mount: GoogleAnalytics already sent page_view via gtag('config').
    if (skipInitial.current) {
      skipInitial.current = false;
      return;
    }
    const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
    sendPageView(path, gaId);
  }, [pathname, gaId]);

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
