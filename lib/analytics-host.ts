/** Measurement is allowed only on the public apex host. www redirects there. */
export function isAnalyticsHost(hostname: string): boolean {
  return hostname.trim().toLowerCase() === "qnvotech.com";
}

export function analyticsHostAllowed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return isAnalyticsHost(window.location.hostname);
  } catch {
    return false;
  }
}
