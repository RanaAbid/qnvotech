import type { MetadataRoute } from "next";
import { industries } from "@/content/industries";
import { insights } from "@/content/insights";
import { products } from "@/content/products";
import { services } from "@/lib/data";
import { absoluteUrl, legalPagesIndexable, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Build/deploy time — avoids a stale hardcoded lastmod across every URL.
  const lastModified = new Date();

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
    { path: "/products/my-pos/use-cases/", priority: 0.75, changeFrequency: "monthly" },
    { path: "/about/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/how-we-deliver/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/watch/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/partners/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/resources/", priority: 0.75, changeFrequency: "weekly" },
    { path: "/case-studies/", priority: 0.75, changeFrequency: "monthly" },
    { path: "/insights/", priority: 0.65, changeFrequency: "weekly" },
    { path: "/reviews/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faq/", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/free-website-audit/", priority: 0.8, changeFrequency: "weekly" },
    { path: "/book-consultation/", priority: 0.8, changeFrequency: "weekly" },
    { path: "/pricing/", priority: 0.8, changeFrequency: "weekly" },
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
      lastModified,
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

  const watchFilm = {
    url: absoluteUrl("/watch/"),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    videos: [
      {
        title: "QNVO Technologies services film",
        thumbnail_loc: `${siteUrl}/images/qnvo-services-film.jpg`,
        description:
          "A 55-second film of QNVO Technologies service tracks, products, written scope, and how a project conversation starts.",
        content_loc: `${siteUrl}/videos/qnvo-services-film.mp4`,
        duration: 55,
        publication_date: "2026-12-21",
        family_friendly: "yes" as const,
      },
    ],
  };

  return [...primary.filter((entry) => entry.url !== watchFilm.url), watchFilm, ...articles, ...legal];
}
