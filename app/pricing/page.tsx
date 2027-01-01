import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { LeadAtmosphere } from "@/components/LeadAtmosphere";
import { Reveal } from "@/components/Motion";
import { PricingJumpNav } from "@/components/PricingJumpNav";
import { Container, TextLink } from "@/components/ui";
import { pricingLines } from "@/content/leads";
import { pageMetadata, webPageNode } from "@/lib/seo";
import { absoluteUrl, publicEmail } from "@/lib/site";
import { contactHref } from "@/lib/contact-links";

const title = "Pricing | AI, Web, SEO, ERP & SaaS | QNVO Technologies";
const description =
  "USD pricing for QNVO Technologies AI agents, web development, technical SEO, ERP solutions and SaaS development. Book a consultation to discuss the right tier.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/pricing/",
});

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.12" />
      <path d="M5.5 10.4 8.4 13.2 14.5 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Pricing", path: "/pricing/" },
      ]}
      eyebrow="USD pricing"
      title="Clear tiers. Written scope."
      lede="Pick a service line, compare the published tiers, then book a consultation. Delivery, revisions and inclusions are listed before you message us."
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
            itemListElement: [
              ...line.tiers.map((tier, index) => ({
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
              ...(line.maintenance
                ? [
                    {
                      "@type": "Offer",
                      position: line.tiers.length + 1,
                      name: line.maintenance.label,
                      price: line.maintenance.priceUsd,
                      priceCurrency: "USD",
                      description: line.maintenance.note,
                      url: absoluteUrl("/book-consultation/"),
                      priceSpecification: {
                        "@type": "UnitPriceSpecification",
                        price: line.maintenance.priceUsd,
                        priceCurrency: "USD",
                        unitText: "MONTH",
                      },
                    },
                  ]
                : []),
            ],
          },
        })),
      ]}
    >
      <section className="lead-stage lead-stage--pricing">
        <LeadAtmosphere tone="mist" />
        <Container className="relative z-[1]">
          <Reveal variant="blur">
            <div className="lead-price-hero">
              <div className="lead-price-hero__copy">
                <p className="lead-stage__eyebrow">How to use this page</p>
                <h2 className="lead-price-hero__title">Published service lines. Clear starting prices.</h2>
                <p className="lead-price-hero__lede">
                  Jump to a line, scan delivery and inclusions, then book the tier that matches your written scope. A message starts a conversation — it is not a locked contract.
                </p>
                <div className="lead-price-hero__actions">
                  <Link href="/book-consultation/" className="btn btn-blue" data-cta="pricing_book">
                    Book consultation
                  </Link>
                  <Link href="/free-website-audit/" className="btn btn-outline" data-cta="pricing_free_audit">
                    Free website audit
                  </Link>
                </div>
              </div>
              <aside className="lead-price-hero__aside" aria-label="Reading tips">
                <p className="lead-price-hero__aside-label">On every card</p>
                <ul className="lead-price-hero__tips">
                  <li>
                    <span>01</span>
                    <p>Price in USD</p>
                  </li>
                  <li>
                    <span>02</span>
                    <p>Delivery window</p>
                  </li>
                  <li>
                    <span>03</span>
                    <p>Revision rounds</p>
                  </li>
                  <li>
                    <span>04</span>
                    <p>What is included</p>
                  </li>
                </ul>
              </aside>
            </div>
          </Reveal>

          <Reveal className="mt-10" variant="rise">
            <PricingJumpNav lines={pricingLines} />
          </Reveal>

          <div className="lead-price-stack">
            {pricingLines.map((line, lineIndex) => (
              <Reveal key={line.id} variant={lineIndex % 2 === 0 ? "left" : "right"}>
                <article id={line.id} className={`lead-price-band lead-price-band--${line.accent}`}>
                  <header className="lead-price-band__head">
                    <div className="lead-price-band__badge" aria-hidden="true">
                      <span>0{lineIndex + 1}</span>
                    </div>
                    <div className="lead-price-band__intro">
                      <p className="lead-price-band__kicker">Service line</p>
                      <h2 className="lead-price-band__title">{line.title}</h2>
                      <p className="lead-price-band__summary">{line.summary}</p>
                      <p className="lead-price-band__links">
                        <TextLink href={line.href} arrow>
                          Read the full service page
                        </TextLink>
                        {line.id === "web-development" ? (
                          <>
                            <span aria-hidden="true"> · </span>
                            <TextLink href="/insights/nextjs-cost/">Next.js website cost</TextLink>
                          </>
                        ) : null}
                        {line.id === "erp-solutions" ? (
                          <>
                            <span aria-hidden="true"> · </span>
                            <TextLink href="/insights/erp-cost/">ERP cost and custom ERP software development cost</TextLink>
                            <span aria-hidden="true"> · </span>
                            <TextLink href="/insights/custom-erp-software-development/">custom ERP development guide</TextLink>
                          </>
                        ) : null}
                        {line.id === "technical-seo" ? (
                          <>
                            <span aria-hidden="true"> · </span>
                            <TextLink href="/insights/technical-seo-audit-cost/">technical SEO audit price</TextLink>
                          </>
                        ) : null}
                        {line.id === "ai-agents" ? (
                          <>
                            <span aria-hidden="true"> · </span>
                            <TextLink href="/insights/ai-agent-development-cost/">AI agent development cost</TextLink>
                            <span aria-hidden="true"> · </span>
                            <TextLink href="/insights/ai-security-cost/">AI security cost</TextLink>
                          </>
                        ) : null}
                        {line.id === "saas-development" ? (
                          <>
                            <span aria-hidden="true"> · </span>
                            <TextLink href="/insights/saas-development-cost/">SaaS development cost</TextLink>
                          </>
                        ) : null}
                      </p>
                    </div>
                  </header>

                  <div className="lead-price-tiers">
                    {line.tiers.map((tier, tierIndex) => {
                      const featured = line.tiers.length === 1 || tierIndex === 1;
                      return (
                        <div
                          key={tier.name}
                          className={`lead-price-tier${featured ? " lead-price-tier--featured" : ""}`}
                          style={{ ["--tier-i" as string]: tierIndex }}
                        >
                          <div className="lead-price-tier__shine" aria-hidden="true" />
                          <div className="lead-price-tier__top">
                            <h3 className="lead-price-tier__name">{tier.name}</h3>
                            <p className="lead-price-tier__price">
                              <span>{tier.priceLabel.replace(/ \/ month$/, "")}</span>
                              <em>{tier.billing === "month" ? "/ mo · USD" : "USD"}</em>
                            </p>
                          </div>
                          <div className="lead-price-tier__facts">
                            <p className="lead-price-tier__meta">
                              <strong>Delivery</strong>
                              {tier.delivery}
                            </p>
                            <p className="lead-price-tier__meta">
                              <strong>Revisions</strong>
                              {tier.revisions}
                            </p>
                          </div>
                          <ul className="lead-price-tier__list">
                            {tier.includes.map((item) => (
                              <li key={item}>
                                <span className="lead-price-tier__check">
                                  <CheckIcon />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <Link
                            href="/book-consultation/"
                            className={`btn lead-price-tier__cta ${featured ? "btn-blue" : "btn-outline"}`}
                            data-cta="pricing_tier_book"
                          >
                            Book {tier.name}
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                  {line.maintenance ? (
                    <p className="lead-price-band__maintenance">
                      <strong>
                        {line.maintenance.label}: {line.maintenance.priceLabel}
                      </strong>
                      <span>{line.maintenance.note}</span>
                    </p>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16" variant="rise">
            <aside className="lead-price-founding" aria-labelledby="founding-offer-heading">
              <div className="lead-price-founding__glow" aria-hidden="true" />
              <p className="lead-price-founding__eyebrow">Limited offer</p>
              <h2 id="founding-offer-heading" className="lead-price-founding__title">
                Founding clients: 40% off your first service
              </h2>
              <p className="lead-price-founding__copy">
                We are taking on our first three clients at 40% off any one service — AI agents, web development,
                technical SEO, ERP solutions, or SaaS development. In return we ask for an honest testimonial, a review on
                Clutch, and permission to publish a short case study with your logo. Published prices stay as listed
                above; the discount is applied in your written quote. When the three spots are filled, this offer closes.
              </p>
              <div className="lead-price-founding__actions">
                <Link href="/book-consultation/" className="btn btn-blue" data-cta="pricing_founding">
                  Claim a founding spot
                </Link>
              </div>
              <p className="lead-price-founding__note">
                One discounted service per client. Scope and discount confirmed in writing before work starts.
              </p>
            </aside>
          </Reveal>

          <Reveal className="mt-10" variant="scale">
            <div className="lead-price-close">
              <div className="lead-price-close__glow" aria-hidden="true" />
              <p className="lead-price-close__eyebrow">Next step</p>
              <h2 className="lead-price-close__title">Ready to confirm a tier?</h2>
              <p className="lead-price-close__copy">
                Tell us the service line, the systems involved, and which tier looks closest. Email{" "}
                <a href={`mailto:${publicEmail}`}>{publicEmail}</a> or book a short consultation.
              </p>
              <div className="lead-price-close__actions">
                <Link href="/book-consultation/" className="btn btn-blue" data-cta="pricing_close_book">
                  Book consultation
                </Link>
                <Link href={contactHref({ topic: "pricing" })} className="btn btn-white" data-cta="pricing_contact">
                  Contact form
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </InnerPage>
  );
}
