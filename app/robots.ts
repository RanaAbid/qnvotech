import type { MetadataRoute } from "next";
import { legalPagesIndexable, siteUrl } from "@/lib/site";

const agents = [
  "*",
  "GPTBot",
  "OAI-SearchBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
  "Meta-ExternalAgent",
  "Applebot-Extended",
  "DuckAssistBot",
  "YouBot",
  "ChatGPT-User",
];

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/"];

  // Live legal pages (/privacy/, /terms/, /cookies/, /accessibility/) are indexable.
  // Legacy aliases (privacy-policy, terms-of-use, …) only 308 → those URLs — do not Disallow.
  if (!legalPagesIndexable) {
    disallow.push("/privacy/", "/terms/", "/accessibility/", "/cookies/");
  }

  return {
    rules: agents.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow,
    })),
    // Sitemap path must not get a trailing slash (absoluteUrl adds one for HTML routes).
    // No Host: line — Bing (and Google) do not support that robots directive.
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
