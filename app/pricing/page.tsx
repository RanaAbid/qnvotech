import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { LeadAtmosphere } from "@/components/LeadAtmosphere";
import { Reveal } from "@/components/Motion";
import { Container, TextLink } from "@/components/ui";
import { pricingLines } from "@/content/leads";
import { pageMetadata, webPageNode } from "@/lib/seo";
import { absoluteUrl, publicEmail } from "@/lib/site";

const title = "Pricing | AI, Web & SEO | QNVO Technologies";
const description =
  "USD pricing for QNVO Technologies AI agents, web development and technical SEO — Pakistan delivery rates converted for worldwide clients. Book a consultation to start.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/pricing/",
});

export default function PricingPage() {
  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Pricing", path: "/pricing/" },
      ]}
      eyebrow="USD pricing"
      title="Clear tiers. Written scope."
      lede="Pakistan delivery rates converted to US dollars for worldwide clients. Every tier lists delivery, revisions and inclusions — then book a consultation to confirm fit."
      extraGraph={[
        webPageNode({
          name: "Pricing",
          description,
          path: "/pricing/",
          type: "WebPage",
        }),
        ...pricingLines.map((line) => ({
          "@type": "Service",
          name: line.title,
          description: line.summary,
          url: absoluteUrl(line.href),
          provider: { "@type": "Organization", name: "QNVO Technologies", email: publicEmail },
          areaServed: "Worldwide",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${line.title} tiers`,
            itemListElement: line.tiers.map((tier, index) => ({
              "@type": "Offer",
              position: index + 1,
              name: tier.name,
              price: tier.priceUsd,
              priceCurrency: "USD",
              description: `${tier.delivery}. ${tier.revisions}. Includes: ${tier.includes.join("; ")}.`,
              url: absoluteUrl("/book-consultation/"),
              ...(tier.billing === "month"
                ? { priceSpecification: { "@type": "UnitPriceSpecification", price: tier.priceUsd, priceCurrency: "USD", unitText: "MONTH" } }
                : {}),
            })),
          },
        })),
      ]}
    >
      <section className="lead-stage lead-stage--pricing">
        <LeadAtmosphere tone="mist" />
        <Container className="relative z-[1]">
          <Reveal variant="blur">
            <div className="lead-stage__intro max-w-3xl">
              <p className="lead-stage__eyebrow">How to read this page</p>
              <p className="lead-stage__copy mt-4 text-lg leading-relaxed">
                Amounts are in <strong className="text-navy">USD</strong>, based on Pakistan market delivery converted for international quoting (~PKR 280 ≈ $1). A message still starts a conversation — not a locked contract.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/book-consultation/" className="btn btn-blue">
                  Book consultation
                </Link>
                <Link href="/free-website-audit/" className="btn btn-outline">
                  Free website audit
                </Link>
              </div>
            </div>
          </Reveal>

          <nav className="lead-price-jump stagger-host mt-10" aria-label="Service lines">
            {pricingLines.map((line) => (
              <a key={line.id} href={`#${line.id}`} className={`lead-price-jump__chip lead-price-jump__chip--${line.accent}`}>
                {line.title}
              </a>
            ))}
          </nav>

          <div className="mt-14 grid gap-20">
            {pricingLines.map((line, lineIndex) => (
              <Reveal key={line.id} variant={lineIndex % 2 === 0 ? "left" : "right"}>
                <article id={line.id} className={`lead-price-band lead-price-band--${line.accent}`}>
                  <header className="lead-price-band__head">
                    <p className="lead-price-band__index">0{lineIndex + 1}</p>
                    <div>
                      <h2 className="lead-price-band__title">{line.title}</h2>
                      <p className="lead-price-band__summary">{line.summary}</p>
                      <TextLink href={line.href}>Open service page</TextLink>
                    </div>
                  </header>

                  <div className="lead-price-tiers">
                    {line.tiers.map((tier, tierIndex) => (
                      <div
                        key={tier.name}
                        className="lead-price-tier"
                        style={{ ["--tier-i" as string]: tierIndex }}
                      >
                        <div className="lead-price-tier__top">
                          <h3 className="lead-price-tier__name">{tier.name}</h3>
                          <p className="lead-price-tier__price">
                            <span>{tier.priceLabel}</span>
                            <em>USD</em>
                          </p>
                        </div>
                        <p className="lead-price-tier__meta">
                          <strong>Delivery</strong> {tier.delivery}
                        </p>
                        <p className="lead-price-tier__meta">
                          <strong>Revisions</strong> {tier.revisions}
                        </p>
                        <ul className="lead-price-tier__list">
                          {tier.includes.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <Link href="/book-consultation/" className="btn btn-blue lead-price-tier__cta">
                          Book this tier
                        </Link>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="lead-stage__footer mt-16">
            <p className="text-slate">
              Questions before you pick a tier? Email{" "}
              <TextLink href={`mailto:${publicEmail}`}>{publicEmail}</TextLink> or{" "}
              <TextLink href="/book-consultation/">book a consultation</TextLink>.
            </p>
          </Reveal>
        </Container>
      </section>
    </InnerPage>
  );
}
