/** Measurement is allowed only on the public canonical hosts. */
export function isAnalyticsHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase();
  return host === "qnvotech.com" || host === "www.qnvotech.com";
}

export function analyticsHostAllowed(): boolean {
  if (typeof window === "undefined") return false;
  return isAnalyticsHost(window.location.hostname);
}
