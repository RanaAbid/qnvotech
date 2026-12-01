import Link from "next/link";
import { Container } from "@/components/ui";
import type { Service } from "@/lib/data";
import { FadeIn, Stagger, StaggerItem } from "./FadeIn";

const FEATURED_SLUGS = [
  "ai-agent-development",
  "ai-automation",
  "ai-machine-learning",
  "web-development",
  "ecommerce-development",
  "enterprise-software-development",
  "erp-solutions",
  "shopify-development",
  "wordpress-development",
  "wix-development",
  "technical-seo",
  "website-security-optimization",
] as const;

const FEATURED_TITLES: Record<(typeof FEATURED_SLUGS)[number], string> = {
  "ai-agent-development": "AI Agent Development",
  "ai-automation": "AI Automation",
  "ai-machine-learning": "Machine Learning",
  "web-development": "Web Development",
  "ecommerce-development": "E-commerce",
  "enterprise-software-development": "Enterprise Software Development",
  "erp-solutions": "Custom ERP Software",
  "shopify-development": "Shopify",
  "wordpress-development": "WordPress",
  "wix-development": "Wix",
  "technical-seo": "Technical SEO",
  "website-security-optimization": "Security Optimization",
};

const FEATURED_TONES = ["ai", "ai", "ai", "web", "web", "soft", "soft", "web", "web", "web", "grow", "sec"] as const;

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HomeServices({ catalog }: { catalog: Service[] }) {
  const bySlug = new Map(catalog.map((service) => [service.slug, service]));
  const featured = FEATURED_SLUGS.map((slug, index) => {
    const service = bySlug.get(slug);
    if (!service) return null;
    return {
      slug,
      title: FEATURED_TITLES[slug],
      card: service.card,
      tone: FEATURED_TONES[index],
    };
  }).filter(Boolean) as { slug: string; title: string; card: string; tone: string }[];

  return (
    <section className="qx-services" aria-labelledby="services-heading">
      <Container>
        <FadeIn className="qx-services__intro">
          <p className="qx-kicker">Services</p>
          <h2 id="services-heading" className="qx-title qx-title--wide">
            AI services first, then web, software and operations
          </h2>
          <p className="qx-lead">
            Every page says who the service is for, what a typical scope can include, and what QNVO Technologies does
            not promise. The full catalog includes Shopify, WordPress, Wix and related capability areas.
          </p>
        </FadeIn>

        <Stagger className="qx-services__grid">
          {featured.map((service, index) => (
            <StaggerItem key={service.slug}>
              <Link href={`/services/${service.slug}/`} className={`qx-service qx-service--${service.tone}`}>
                <span className="qx-service__num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.card}</p>
                <span className="qx-service__go" aria-hidden="true">
                  →
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeIn>
          <Link href="/services/" className="qx-link">
            Browse all {catalog.length} service areas
            <Arrow />
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
