import Link from "next/link";
import { contactHref } from "@/lib/contact-links";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { Cta } from "@/components/Cta";
import { FaqList } from "@/components/FaqList";
import { FaqStructuredData, StructuredData } from "@/components/JsonLd";
import { Reveal } from "@/components/Motion";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceEngageBand } from "@/components/ServiceEngageBand";
import { Container, InsightProse, TextLink } from "@/components/ui";
import type { Insight } from "@/content/insights";
import { pricingLineById, startingOfferForService } from "@/content/leads";
import { products } from "@/content/products";
import type { Service } from "@/lib/data";
import { serviceGroups, servicesForGroup } from "@/lib/data";
import { breadcrumbNode, serviceNode } from "@/lib/seo";

const baseSections = [
  { id: "problem", label: "Problem" },
  { id: "audience", label: "Who it is for" },
  { id: "scope", label: "Scope" },
  { id: "approach", label: "Approach" },
  { id: "process", label: "Process" },
  { id: "technologies", label: "Technologies" },
  { id: "faq", label: "FAQ" },
] as const;

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M5 12.5 9.2 17 19 7" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function groupForService(service: Service, catalog: Service[]) {
  return serviceGroups.find((group) => servicesForGroup(group, catalog).some((item) => item.slug === service.slug));
}

export function ServiceDetail({
  service,
  catalog,
  related,
  relatedInsights = [],
  crumbs,
}: {
  service: Service;
  catalog: Service[];
  related: Service[];
  relatedInsights?: Insight[];
  crumbs: Crumb[];
}) {
  const group = groupForService(service, catalog);
  const pricing = service.pricingLineId ? pricingLineById(service.pricingLineId) : undefined;
  const startingOffer = startingOfferForService(pricing);
  const tiersHref = pricing ? "#pricing" : undefined;
  const relatedProduct = products.find((product) => product.relatedServiceSlugs.includes(service.slug));
  const contentSections = service.contentSections ?? [];
  const sections = [
    ...(pricing ? [{ id: "pricing", label: "Pricing" }] : []),
    ...baseSections.slice(0, 3),
    ...contentSections.map((section) => ({ id: section.id, label: section.heading })),
    ...baseSections.slice(3),
  ];

  return (
    <>
      <StructuredData data={[breadcrumbNode(crumbs), serviceNode(service, pricing)]} />
      <FaqStructuredData items={service.faqs} />

      <div className="svc-detail-hero page-banner-enter">
        <div className="svc-detail-hero-glow" aria-hidden="true" />
        <Container className="relative z-10 py-12 md:py-16 lg:py-20">
          <Breadcrumbs items={crumbs} onDark />
          <div className="svc-detail-hero-grid mt-8">
            <div>
              <p className="anim-eyebrow svc-detail-kicker">
                <span className="svc-detail-icon" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={service.icon} alt="" width={28} height={28} decoding="async" aria-hidden="true" />
                </span>
                <span>{group ? group.title : "Service area"}</span>
              </p>
              <h1 className="anim-title mt-4 font-display text-[2rem] font-bold leading-[1.08] text-white md:text-[2.7rem] lg:text-[3.15rem]">
                {service.h1}
              </h1>
              <p className="anim-copy mt-5 text-lg leading-relaxed text-offwhite md:text-xl">{service.summary}</p>
              <div className="anim-cta mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={contactHref({ service: service.slug })} className="btn btn-blue" data-cta="service_contact">
                  Discuss this service
                  <ArrowIcon />
                </Link>
                <Link href="/free-website-audit/" className="btn btn-white" data-cta="service_free_audit">
                  Free website audit
                  <ArrowIcon />
                </Link>
              </div>
              <p className="svc-detail-price anim-copy">
                <strong>
                  Starting at ${startingOffer.priceUsd}
                  {startingOffer.billing === "month" ? "/mo" : ""}
                </strong>
                <span>
                  {pricing
                    ? `${startingOffer.label}. Published tiers below — final price depends on scope agreed in writing.`
                    : "Final price depends on scope agreed in writing."}
                </span>
              </p>
              <nav className="svc-detail-jump" aria-label="On this page">
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`} className="svc-detail-jump-link">
                    {section.label}
                  </a>
                ))}
              </nav>
            </div>

            <aside className="svc-detail-panel anim-cta" aria-label="Service snapshot">
              <p className="svc-detail-panel-label">On this page</p>
              <ul className="svc-detail-stats">
                <li>
                  <strong>{String(service.deliverables.length).padStart(2, "0")}</strong>
                  <span>Scope items described</span>
                </li>
                <li>
                  <strong>{String(service.process.length).padStart(2, "0")}</strong>
                  <span>Delivery steps outlined</span>
                </li>
                <li>
                  <strong>{String(service.technologies.length).padStart(2, "0")}</strong>
                  <span>Tools that can be discussed</span>
                </li>
              </ul>
              <p className="svc-detail-panel-price">
                <strong>
                  Starting at ${startingOffer.priceUsd}
                  {startingOffer.billing === "month" ? "/mo" : ""}
                </strong>
                <span>
                  {pricing
                    ? pricing.tiers.map((tier) => `${tier.name} ${tier.priceLabel}`).join(" · ")
                    : "Final price depends on scope agreed in writing."}
                </span>
              </p>
              <p className="svc-detail-panel-note">
                Counts describe this page&apos;s outline — not fees, timelines or results. Those belong in a written agreement.
              </p>
              <Link href={contactHref({ service: service.slug })} className="svc-detail-panel-cta">
                Start a conversation
                <ArrowIcon />
              </Link>
              <Link href="/how-we-deliver/" className="svc-detail-panel-link">
                Read the delivery process
              </Link>
            </aside>
          </div>
        </Container>
      </div>

      <ServiceEngageBand placement="top" pricing={pricing} tiersHref={tiersHref} />

      {service.slug === "ai-automation" ? (
        <section className="bg-white py-8" aria-label="AI use cases">
          <Container>
            <p className="text-lg leading-relaxed text-slate">
              AI solutions delivered under QNVO Technologies&apos; team leadership are described on the{" "}
              <TextLink href="/use-cases/">AI use cases</TextLink> page. Client names and identifying details are withheld
              for confidentiality.
            </p>
          </Container>
        </section>
      ) : null}

      {pricing ? (
        <section id="pricing" className="svc-detail-pricing" aria-labelledby="svc-pricing-heading">
          <Container>
            <Reveal variant="blur">
              <div className="svc-detail-pricing__head">
                <p className="svc-detail-section-kicker">Published pricing</p>
                <h2 id="svc-pricing-heading">{pricing.title} — USD tiers</h2>
                <p>
                  {pricing.summary} Final price depends on modules and scope agreed in writing.{" "}
                  <TextLink href="/pricing/" arrow>
                    Compare all service lines
                  </TextLink>
                </p>
              </div>
              <div className={`lead-price-tiers svc-detail-pricing__tiers lead-price-band--${pricing.accent}`}>
                {pricing.tiers.map((tier, tierIndex) => {
                  const featured = pricing.tiers.length === 1 || tierIndex === 1;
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
                        data-cta="service_tier_book"
                      >
                        Book {tier.name}
                      </Link>
                    </div>
                  );
                })}
              </div>
              {pricing.maintenance ? (
                <p className="svc-detail-pricing__maintenance">
                  <strong>
                    {pricing.maintenance.label}: {pricing.maintenance.priceLabel}
                  </strong>
                  <span>{pricing.maintenance.note}</span>
                </p>
              ) : null}
            </Reveal>
          </Container>
        </section>
      ) : null}

      <section className="svc-detail-body">
        <Container className="svc-detail-layout">
          <div className="svc-detail-main">
            <Reveal>
              <div className="svc-detail-duo">
                <article id="problem" className="svc-detail-story">
                  <p className="svc-detail-section-kicker">01 — Context</p>
                  <h2>The problem this service addresses</h2>
                  <p>
                    <InsightProse text={service.problem} />
                  </p>
                </article>
                <article id="audience" className="svc-detail-story svc-detail-story-tint">
                  <p className="svc-detail-section-kicker">02 — Fit</p>
                  <h2>Who it is for</h2>
                  <p>{service.audience}</p>
                </article>
              </div>
            </Reveal>

            <Reveal className="mt-14" variant="scale">
              <div id="scope" className="svc-detail-block">
                <div className="svc-detail-block-head">
                  <p className="svc-detail-section-kicker">03 — Scope</p>
                  <h2>What a typical scope can include</h2>
                  <p className="svc-detail-block-lede">
                    These are example inclusions for discussion. The written agreement names what is actually in and out of scope.
                  </p>
                </div>
                <ul className="svc-detail-check-grid">
                  {service.deliverables.map((item, index) => (
                    <li key={item}>
                      <span className="svc-detail-check-index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="svc-detail-check-mark" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {contentSections.map((section, sectionIndex) => (
              <Reveal key={section.id} className="mt-14" variant={sectionIndex % 2 === 0 ? "left" : "right"}>
                <div id={section.id} className="svc-detail-block">
                  <div className="svc-detail-block-head">
                    <p className="svc-detail-section-kicker">
                      {String(4 + sectionIndex).padStart(2, "0")} — Focus
                    </p>
                    <h2>{section.heading}</h2>
                  </div>
                  <div className="svc-detail-story space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)}>
                        <InsightProse text={paragraph} />
                      </p>
                    ))}
                  </div>
                  {section.bullets?.length ? (
                    <ul className="svc-detail-check-grid mt-6">
                      {section.bullets.map((item, index) => (
                        <li key={item}>
                          <span className="svc-detail-check-index">{String(index + 1).padStart(2, "0")}</span>
                          <span className="svc-detail-check-mark" aria-hidden="true">
                            <CheckIcon />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.table ? (
                    <div className="svc-detail-table-wrap mt-6">
                      <table className="svc-detail-table">
                        <thead>
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} scope="col">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row.join("|")}>
                              {row.map((cell) => (
                                <td key={cell}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ))}

            <Reveal className="mt-14" variant="left">
              <div id="approach" className="svc-detail-block">
                <div className="svc-detail-block-head">
                  <p className="svc-detail-section-kicker">
                    {String(4 + contentSections.length).padStart(2, "0")} — Approach
                  </p>
                  <h2>How the work is approached</h2>
                </div>
                <ol className="svc-detail-approach">
                  {service.approach.map((item, index) => (
                    <li key={item}>
                      <span className="svc-detail-approach-num">{String(index + 1).padStart(2, "0")}</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal className="mt-14" variant="right">
              <div id="process" className="svc-detail-block svc-detail-process-wrap">
                <div className="svc-detail-block-head">
                  <p className="svc-detail-section-kicker">
                    {String(5 + contentSections.length).padStart(2, "0")} — Delivery
                  </p>
                  <h2>Delivery process</h2>
                  <p className="svc-detail-block-lede">
                    A practical sequence for this service area. Checkpoints and owners are confirmed in the agreement for your project.
                  </p>
                </div>
                <ol className="svc-detail-timeline">
                  {service.process.map((item, index) => (
                    <li key={item}>
                      <span className="svc-detail-timeline-node" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal className="mt-14" variant="blur">
              <div id="technologies" className="svc-detail-block">
                <div className="svc-detail-block-head">
                  <p className="svc-detail-section-kicker">
                    {String(6 + contentSections.length).padStart(2, "0")} — Stack
                  </p>
                  <h2>Technologies and tools</h2>
                  <p className="svc-detail-block-lede">
                    Only tools that fit the written scope are used. This list describes technologies QNVO Technologies can discuss for this
                    service — not a promise that every item appears in every engagement.
                  </p>
                </div>
                <ul className="svc-detail-techs">
                  {service.technologies.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <div className="svc-detail-links">
                <TextLink href={contactHref({ service: service.slug })} arrow>
                  Discuss your project
                </TextLink>
                <span aria-hidden="true">·</span>
                <TextLink href="/pricing/" arrow>
                  See pricing
                </TextLink>
                <span aria-hidden="true">·</span>
                <TextLink href="/how-we-deliver/" arrow>
                  Read the delivery process
                </TextLink>
                {relatedInsights.map((insight) => (
                  <span key={insight.slug} className="contents">
                    <span aria-hidden="true">·</span>
                    <TextLink href={`/insights/${insight.slug}/`}>
                      {insight.serviceLinkLabel ? insight.serviceLinkLabel : `Guide: ${insight.title}`}
                    </TextLink>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="svc-detail-rail" aria-label="Service shortcuts">
            <div className="svc-detail-rail-card">
              <p className="svc-detail-rail-label">Next step</p>
              <h2 className="svc-detail-rail-title">Discuss {service.title}</h2>
              <p className="svc-detail-rail-copy">
                Share the workflow, users and systems involved. QNVO Technologies will say whether it fits this service area.
              </p>
              <Link href={contactHref({ service: service.slug })} className="btn btn-blue w-full justify-center" data-cta="service_rail_contact">
                Contact
                <ArrowIcon />
              </Link>
              <p className="svc-detail-rail-mail">
                Or email{" "}
                <TextLink href="mailto:info@qnvotech.com">info@qnvotech.com</TextLink>
              </p>
            </div>

            {group ? (
              <div className="svc-detail-rail-card svc-detail-rail-quiet">
                <p className="svc-detail-rail-label">Service group</p>
                <p className="svc-detail-rail-group">{group.title}</p>
                <p className="svc-detail-rail-copy">{group.blurb}</p>
                <TextLink href={`/services/#svc-group-${group.id}`} arrow>
                  View group on services
                </TextLink>
              </div>
            ) : null}

            {relatedProduct ? (
              <div className="svc-detail-rail-card svc-detail-rail-quiet">
                <p className="svc-detail-rail-label">Related product</p>
                <TextLink href={`/products/${relatedProduct.slug}/`} arrow>
                  {relatedProduct.name}
                </TextLink>
              </div>
            ) : null}

            {related.length ? (
              <div className="svc-detail-rail-card svc-detail-rail-quiet">
                <p className="svc-detail-rail-label">Related</p>
                <ul className="svc-detail-rail-related">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link className="qnvo-link qnvo-link--arrow" href={`/services/${item.slug}/`}>
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </Container>
      </section>

      <section className="svc-detail-related" aria-labelledby="related-heading">
        <Container>
          <Reveal>
            <p className="svc-detail-section-kicker text-blue">Continue exploring</p>
            <h2 id="related-heading" className="mt-2 font-display text-[1.75rem] font-bold text-navy md:text-[2.25rem]">
              Related services
            </h2>
          </Reveal>
          <Reveal
            className={`stagger-host mt-8 grid gap-6 ${
              related.length === 1 ? "md:grid-cols-1 max-w-xl" : related.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            }`}
            variant="scale"
          >
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="faq" className="svc-detail-faq" aria-labelledby="faq-heading">
        <Container>
          <Reveal>
            <p className="svc-detail-section-kicker">Questions</p>
            <h2 id="faq-heading" className="mt-2 font-display text-[1.75rem] font-bold text-navy md:text-[2.25rem]">
              Questions about this service
            </h2>
          </Reveal>
          <Reveal className="mt-8">
            <FaqList items={service.faqs} />
          </Reveal>
        </Container>
      </section>

      <ServiceEngageBand placement="bottom" pricing={pricing} tiersHref={tiersHref} />

      <Cta
        title={`Talk about ${service.title}`}
        body="Describe the workflow, the users and the systems involved. QNVO Technologies will tell you whether it fits this service."
        contactHref={contactHref({ service: service.slug })}
      />
    </>
  );
}
