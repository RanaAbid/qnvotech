import type { MetadataRoute } from "next";
import { industries } from "@/content/industries";
import { insights } from "@/content/insights";
import { products } from "@/content/products";
import { services } from "@/lib/data";
import { absoluteUrl, contentUpdated, legalPagesIndexable } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${contentUpdated}T00:00:00.000Z`);
  // Package §4c publish date for the four insights (owner-approved 2026-12-04).
  const insightsPublished = new Date("2026-12-04T00:00:00.000Z");

  const primaryPaths: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services/", priority: 0.9, changeFrequency: "weekly" },
    ...services.map((service) => ({
      path: `/services/${service.slug}/`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    { path: "/industries/", priority: 0.8, changeFrequency: "monthly" },
    ...industries.map((industry) => ({
      path: `/industries/${industry.slug}/`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    { path: "/technologies/", priority: 0.75, changeFrequency: "monthly" },
    { path: "/products/", priority: 0.85, changeFrequency: "weekly" },
    ...products.map((product) => ({
      path: `/products/${product.slug}/`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    { path: "/about/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/how-we-deliver/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/partners/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/resources/", priority: 0.75, changeFrequency: "weekly" },
    { path: "/case-studies/", priority: 0.75, changeFrequency: "monthly" },
    { path: "/insights/", priority: 0.65, changeFrequency: "weekly" },
    { path: "/reviews/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faq/", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact/", priority: 0.8, changeFrequency: "monthly" },
    // Lead pages exist in the repo but package §4c/§6 says do NOT add them yet.
  ];

  const primary = primaryPaths.map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }));

  const articles = insights
    .filter((article) => !article.draft)
    .map((article) => ({
      url: absoluteUrl(`/insights/${article.slug}/`),
      lastModified: insightsPublished,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const legal = legalPagesIndexable
    ? (["/privacy/", "/terms/", "/cookies/", "/accessibility/"] as const).map((path) => ({
        url: absoluteUrl(path),
        lastModified,
        changeFrequency: "yearly" as const,
        priority: 0.3,
      }))
    : [];

  return [...primary, ...articles, ...legal];
}
