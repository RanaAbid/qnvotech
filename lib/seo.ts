import type { Metadata } from "next";
import { serviceStartingOffer, type PricingLine } from "@/content/leads";
import type { Insight } from "@/content/insights";
import type { Faq, Service } from "@/lib/data";
import { absoluteUrl, companyName, defaultDescription, publicEmail, siteUrl } from "@/lib/site";

type Crumb = { name: string; path: string };

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

/** Verified live 2026-12-04 — returns HTTP 200. */
const ogImage = {
  url: `${siteUrl}/og-default.png`,
  width: 1200,
  height: 630,
  alt: "QNVO Technologies wordmark",
};

const organizationDescription =
  "QNVO Technologies is a custom software development company for AI, web development, ecommerce, cloud, cybersecurity and technical SEO.";

const organizationSameAs = [
  "https://www.youtube.com/@qnvotech",
  "https://x.com/qnvotech",
  "https://www.instagram.com/qnvotech/",
  "https://www.facebook.com/qnvotech",
  "https://www.linkedin.com/company/qnvotechnologies/",
  "https://www.tiktok.com/@qnvotech",
];

/** Public social profile URLs — same set as Organization `sameAs` (footer + schema). */
export const socialProfiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/qnvotechnologies/" },
  { label: "Instagram", href: "https://www.instagram.com/qnvotech/" },
  { label: "X", href: "https://x.com/qnvotech" },
  { label: "YouTube", href: "https://www.youtube.com/@qnvotech" },
  { label: "Facebook", href: "https://www.facebook.com/qnvotech" },
  { label: "TikTok", href: "https://www.tiktok.com/@qnvotech" },
] as const;

/** Public Clutch profile — text link only; no badge or rating claimed. */
export const clutchProfileUrl = "https://clutch.co/profile/qnvo-technologies";

/** Package §4e Service overrides for the three core pages (Name + Description + serviceType). */
const coreServiceSchema: Record<string, { name: string; description: string; serviceType: string }> = {
  "ai-agent-development": {
    name: "AI Agent Pricing and Development",
    description:
      "AI agent pricing and development for bounded tasks with approved data and human review. Discovery $50 / Build $200 / Operate $100/mo. No accuracy guarantees.",
    serviceType: "AI Agent Development",
  },
  "web-development": {
    name: "Web Development Company Services for Businesses",
    description:
      "Web development for business sites with SEO-friendly structure, accessibility and speed. QNVO Technologies — worldwide delivery.",
    serviceType: "Web Development",
  },
  "technical-seo": {
    name: "Technical SEO Services for Google and Search Engines",
    description:
      "Technical SEO for Google crawlability, metadata, structured data, links and speed. QNVO Technologies — no ranking guarantees.",
    serviceType: "Technical SEO",
  },
};

/**
 * Schema Name aligned to shortened `<title>` text (brand suffix removed).
 * Keeps visible H1 / page copy unchanged — only Service JSON-LD `name`.
 */
const alignedServiceSchemaNames: Record<string, string> = {
  "shopify-development": "Shopify Development Company",
  "wordpress-development": "WordPress Development Company",
  "cloud-devops": "Cloud DevOps & Infrastructure",
  "it-helpdesk-support": "IT Helpdesk Support Services",
  "ai-machine-learning": "AI & Machine Learning Services",
  "ai-security-agents": "AI Security Agents for Business",
  "digital-marketing": "Digital Marketing Services",
  "saas-development": "SaaS Product Development Services",
  "api-development-integration": "API Development & Integration",
  "database-management": "Database Management Services",
  "ui-ux-design": "UI UX Design Agency Services",
  "iot-solutions": "IoT Solutions & Device Services",
  "website-security-optimization": "Website Security & Optimization",
};

/** Derive schema Name from a page seoTitle by dropping the brand suffix. */
export function schemaNameFromSeoTitle(seoTitle: string): string {
  return seoTitle.replace(/\s*\|\s*QNVO Technologies\s*$/i, "").trim();
}

function normalizeDescription(description: string): string {
  return description.replace(/\s+/g, " ").trim();
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const metaDescription = normalizeDescription(description);
  return {
    title,
    description: metaDescription,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
    openGraph: {
      title,
      description: metaDescription,
      url,
      siteName: companyName,
      type,
      locale: "en_US",
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: metaDescription,
      images: [ogImage.url],
    },
  };
}

/** Package §4e Organization — logo from the current square mark; no foundingDate, address or phone. */
export function organizationNode(): Record<string, unknown> {
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: companyName,
    alternateName: "QNVO",
    url: absoluteUrl("/"),
    email: publicEmail,
    description: organizationDescription,
    logo: `${siteUrl}/android-chrome-512x512.png`,
    areaServed: "Worldwide",
    sameAs: organizationSameAs,
  };
}

export function websiteNode(): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: absoluteUrl("/"),
    name: companyName,
    description: defaultDescription,
    inLanguage: "en",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function webPageNode({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage" | "FAQPage";
}): Record<string, unknown> {
  return {
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description: normalizeDescription(description),
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en",
  };
}

export function breadcrumbNode(items: Crumb[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceNode(service: Service, pricingLine?: PricingLine): Record<string, unknown> {
  const core = coreServiceSchema[service.slug];
  const aligned = alignedServiceSchemaNames[service.slug];
  const node: Record<string, unknown> = {
    "@type": "Service",
    name: core?.name ?? aligned ?? service.h1,
    description: core?.description ?? service.description,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: "Worldwide",
    // Align serviceType with shortened title text (same as Service name) for the 12 remapped pages.
    serviceType: core?.serviceType ?? aligned ?? service.h1,
  };
  if (pricingLine?.tiers.length) {
    const offers: Record<string, unknown>[] = pricingLine.tiers.map((tier) => {
      const offer: Record<string, unknown> = {
        "@type": "Offer",
        name: tier.name,
        price: tier.priceUsd,
        priceCurrency: "USD",
        description: `${tier.delivery}. ${tier.revisions}.`,
        url: absoluteUrl(`/services/${service.slug}/`),
        availability: "https://schema.org/OnlineOnly",
      };
      if (tier.billing === "month") {
        offer.priceSpecification = {
          "@type": "UnitPriceSpecification",
          price: tier.priceUsd,
          priceCurrency: "USD",
          unitText: "MONTH",
        };
      }
      return offer;
    });
    if (pricingLine.maintenance) {
      offers.push({
        "@type": "Offer",
        name: pricingLine.maintenance.label,
        price: pricingLine.maintenance.priceUsd,
        priceCurrency: "USD",
        description: pricingLine.maintenance.note,
        url: absoluteUrl(`/services/${service.slug}/`),
        availability: "https://schema.org/OnlineOnly",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: pricingLine.maintenance.priceUsd,
          priceCurrency: "USD",
          unitText: "MONTH",
        },
      });
    }
    node.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: `${pricingLine.title} pricing`,
      itemListElement: offers,
    };
  } else {
    node.offers = {
      "@type": "Offer",
      name: serviceStartingOffer.label,
      price: serviceStartingOffer.priceUsd,
      priceCurrency: "USD",
      description: "Starting at $50. Final price depends on scope agreed in writing.",
      url: absoluteUrl(`/services/${service.slug}/`),
      availability: "https://schema.org/OnlineOnly",
    };
  }
  return node;
}

/** VideoObject for a walkthrough or film that is visibly embedded on the page. */
export function videoObjectNode(input: {
  name: string;
  description: string;
  path: string;
  contentUrl: string;
  thumbnailUrl: string;
  uploadDate: string;
  duration?: string;
  embedUrl?: string;
  transcript?: string;
  clips?: Array<{ name: string; startOffset: number; endOffset: number }>;
}): Record<string, unknown> {
  const pageUrl = absoluteUrl(input.path);
  return {
    "@type": "VideoObject",
    name: input.name,
    description: input.description,
    thumbnailUrl: input.thumbnailUrl,
    uploadDate: input.uploadDate,
    contentUrl: input.contentUrl,
    url: pageUrl,
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: companyName,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/android-chrome-512x512.png`,
      },
    },
    creator: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: companyName,
      url: absoluteUrl("/"),
    },
    ...(input.duration ? { duration: input.duration } : {}),
    ...(input.embedUrl ? { embedUrl: input.embedUrl } : {}),
    ...(input.transcript ? { transcript: input.transcript } : {}),
    ...(input.clips?.length
      ? {
          hasPart: input.clips.map((clip) => ({
            "@type": "Clip",
            name: clip.name,
            startOffset: clip.startOffset,
            endOffset: clip.endOffset,
            url: `${pageUrl}?t=${clip.startOffset}`,
          })),
        }
      : {}),
  };
}

/** LocalBusiness subtype for local search. Phone is intentionally omitted — not published on the website. */
export function professionalServiceNode(): Record<string, unknown> {
  return {
    "@type": "ProfessionalService",
    name: "QNVO Technologies",
    description:
      "Custom software development company for AI agents, automation, web development, technical SEO and enterprise software. Worldwide.",
    url: absoluteUrl("/"),
    email: "info@qnvotech.com",
    foundingDate: "2026-10",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "00:00",
      closes: "23:59",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      postalCode: "44000",
      addressCountry: "PK",
    },
    areaServed: [
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
      { "@type": "Country", name: "Pakistan" },
    ],
    sameAs: [
      "https://www.linkedin.com/company/qnvotechnologies/",
      "https://www.facebook.com/qnvotech",
      "https://www.instagram.com/qnvotech/",
      "https://x.com/qnvotech",
      "https://www.tiktok.com/@qnvotech",
      "https://www.youtube.com/@qnvotech",
    ],
  };
}

export function softwareApplicationNode(input: {
  name: string;
  description: string;
  path: string;
  applicationUrl: string;
  featureList: string[];
  image?: string;
}): Record<string, unknown> {
  return {
    "@type": "SoftwareApplication",
    name: input.name,
    description: normalizeDescription(input.description),
    url: absoluteUrl(input.path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      description: "Pricing is not published on this page. Contact QNVO Technologies for a written agreement.",
      url: absoluteUrl("/contact/"),
      availability: "https://schema.org/OnlineOnly",
    },
    featureList: input.featureList,
    image: input.image ?? ogImage.url,
    provider: { "@id": `${siteUrl}/#organization` },
    brand: { "@id": `${siteUrl}/#organization` },
    sameAs: [input.applicationUrl],
  };
}

export function faqNode(items: Faq[]): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Package §4e Article — no image until a dedicated article image is verified. */
export function articleNode(article: Insight): Record<string, unknown> {
  return {
    "@type": "Article",
    headline: article.title,
    description: article.description,
    author: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    mainEntityOfPage: absoluteUrl(`/insights/${article.slug}/`),
    inLanguage: "en",
  };
}

type ReviewSchemaInput = {
  authorName: string;
  authorCountry: string;
  rating: number;
  body: string;
  projectTitle: string;
  datePublished: string;
};

/** Standalone Organization node with AggregateRating + Review[] for the reviews page only. */
export function organizationReviewsNode(input: {
  reviews: ReviewSchemaInput[];
  ratingValue: number;
  reviewCount: number;
  bestRating: number;
  worstRating: number;
}): Record<string, unknown> {
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization-reviews`,
    name: companyName,
    url: absoluteUrl("/"),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(input.ratingValue),
      reviewCount: String(input.reviewCount),
      bestRating: String(input.bestRating),
      worstRating: String(input.worstRating),
    },
    review: input.reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.authorName,
        address: {
          "@type": "PostalAddress",
          addressCountry: review.authorCountry,
        },
      },
      datePublished: review.datePublished,
      reviewBody: review.body,
      name: review.projectTitle,
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(review.rating),
        bestRating: "5",
        worstRating: "1",
      },
      itemReviewed: { "@id": `${siteUrl}/#organization` },
    })),
  };
}
