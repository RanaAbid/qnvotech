import type { MetadataRoute } from "next";
import { extendedServiceCatalog } from "@/content/services-extended";
import { industries } from "@/content/industries";
import { insights } from "@/content/insights";
import { products } from "@/content/products";
import { services } from "@/lib/data";
import { extraWatchVideos } from "@/content/watch-videos";
import { lastModifiedFor } from "@/lib/sitemap-lastmod";
import { absoluteUrl, legalPagesIndexable, siteUrl } from "@/lib/site";

const extendedSlugs = new Set(extendedServiceCatalog.map((service) => service.slug));

function pageFile(routePath: string): string {
  if (routePath === "/") return "app/page.tsx";
  return `app${routePath}page.tsx`;
}

function lastmodForPath(routePath: string): string {
  if (routePath.startsWith("/services/") && routePath !== "/services/") {
    const slug = routePath.replace(/^\/services\//, "").replace(/\/$/, "");
    const contentFile = extendedSlugs.has(slug) ? "content/services-extended.ts" : "content/services.ts";
    return lastModifiedFor(["app/services/[slug]/page.tsx", contentFile, "components/ServiceDetail.tsx"]);
  }
  if (routePath.startsWith("/industries/") && routePath !== "/industries/") {
    return lastModifiedFor(["app/industries/[slug]/page.tsx", "content/industries.ts"]);
  }
  if (routePath.startsWith("/products/") && routePath !== "/products/" && routePath !== "/products/my-pos/use-cases/") {
    return lastModifiedFor(["app/products/[slug]/page.tsx", "content/products.ts"]);
  }
  if (routePath === "/products/my-pos/use-cases/") {
    return lastModifiedFor(["app/products/my-pos/use-cases/page.tsx", "content/my-pos-use-cases.ts"]);
  }
  if (routePath === "/watch/") {
    return lastModifiedFor(
      ["app/watch/page.tsx", "components/WatchFilm.tsx", "components/ServicesFilmPlayer.tsx", "public/videos/qnvo-services-film.vtt"],
      ["2026-12-21"],
    );
  }
  if (routePath.startsWith("/watch/") && routePath !== "/watch/") {
    return lastModifiedFor(["app/watch/[slug]/page.tsx", "content/watch-videos.ts"]);
  }
  if (routePath === "/faq/") {
    return lastModifiedFor(["app/faq/page.tsx", "lib/data.ts"]);
  }
  if (["/privacy/", "/terms/", "/cookies/", "/accessibility/"].includes(routePath)) {
    return lastModifiedFor([pageFile(routePath), "content/legal.ts"]);
  }
  return lastModifiedFor([pageFile(routePath)]);
}

export default function sitemap(): MetadataRoute.Sitemap {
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
    ...extraWatchVideos.map((video) => ({
      path: video.path,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    { path: "/partners/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/resources/", priority: 0.75, changeFrequency: "weekly" },
    { path: "/case-studies/", priority: 0.75, changeFrequency: "monthly" },
    { path: "/use-cases/", priority: 0.75, changeFrequency: "monthly" },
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
    lastModified: lastmodForPath(path),
    changeFrequency,
    priority,
  }));

  const articles = insights
    .filter((article) => !article.draft)
    .map((article) => ({
      url: absoluteUrl(`/insights/${article.slug}/`),
      lastModified: lastModifiedFor(["app/insights/[slug]/page.tsx"], [article.updatedAt ?? article.publishedAt]),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const legal = legalPagesIndexable
    ? (["/privacy/", "/terms/", "/cookies/", "/accessibility/"] as const).map((path) => ({
        url: absoluteUrl(path),
        lastModified: lastmodForPath(path),
        changeFrequency: "yearly" as const,
        priority: 0.3,
      }))
    : [];

  const watchFilm = {
    url: absoluteUrl("/watch/"),
    lastModified: lastmodForPath("/watch/"),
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

  const extraWatchEntries = extraWatchVideos.map((video) => ({
    url: absoluteUrl(video.path),
    lastModified: lastmodForPath(video.path),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    videos: [
      {
        title: video.title,
        thumbnail_loc: `${siteUrl}${video.thumbnailPath}`,
        description: video.description,
        content_loc: `${siteUrl}${video.contentPath}`,
        duration: video.durationSeconds,
        publication_date: video.uploadDate.slice(0, 10),
        family_friendly: "yes" as const,
      },
    ],
  }));

  const extraWatchUrls = new Set(extraWatchEntries.map((entry) => entry.url));

  return [
    ...primary.filter((entry) => entry.url !== watchFilm.url && !extraWatchUrls.has(entry.url)),
    watchFilm,
    ...extraWatchEntries,
    ...articles,
    ...legal,
  ];
}
