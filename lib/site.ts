export const companyName = "QNVO Technologies";
export const tagline = "Quality • Next-Gen • Vision • Operations";
export const publicEmail = "info@qnvotech.com";
export const contentUpdated = "2026-12-04";
/** Legal pages are published (privacy, terms, accessibility, cookies). */
export const legalPagesIndexable = true;

export const defaultDescription =
  "QNVO Technologies is a custom software development company for AI agents, web development, ecommerce, cloud, cybersecurity and technical SEO worldwide.";

const DEFAULT_SITE_URL = "https://qnvotech.com";

function normalizeSiteUrl(value: string | undefined): string {
  const trimmed = value?.trim().replace(/\/$/, "") ?? "";
  if (!trimmed) return DEFAULT_SITE_URL;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.toLowerCase();
    // Production hosts always emit the https apex origin, even if env is http or www.
    if (host === "qnvotech.com" || host === "www.qnvotech.com") return DEFAULT_SITE_URL;
    if (url.protocol !== "https:" && url.protocol !== "http:") return DEFAULT_SITE_URL;
    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export function absoluteUrl(path: string): string {
  if (path === "/") return `${siteUrl}/`;
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${withLeading.endsWith("/") ? withLeading : `${withLeading}/`}`;
}
