import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { Cta } from "@/components/Cta";
import { FaqList } from "@/components/FaqList";
import { FaqStructuredData, StructuredData } from "@/components/JsonLd";
import { Reveal } from "@/components/Motion";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceEngageBand } from "@/components/ServiceEngageBand";
import { Container } from "@/components/ui";
import {
  aiSecurityFit,
  aiSecurityJobs,
  aiSecurityNotFit,
  aiSecurityProblems,
  aiSecuritySteps,
  aiSecurityWhy,
} from "@/content/ai-security-agents";
import { pricingLineById } from "@/content/leads";
import { contactHref } from "@/lib/contact-links";
import type { Service } from "@/lib/data";
import { breadcrumbNode, serviceNode } from "@/lib/seo";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ShieldVisual() {
  return (
    <div className="asa-shield" aria-hidden="true">
      <svg className="asa-shield-svg" viewBox="0 0 360 420" role="presentation">
        <defs>
          <linearGradient id="asa-shield-fill" x1="40" y1="20" x2="320" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0A3A7A" />
            <stop offset="1" stopColor="#02285F" />
          </linearGradient>
          <linearGradient id="asa-shield-edge" x1="30" y1="10" x2="330" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#01A8D2" />
            <stop offset="0.55" stopColor="#0070E8" />
            <stop offset="1" stopColor="#05D597" />
          </linearGradient>
          <filter id="asa-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M180 28 48 78v118c0 86 54 148 132 176 78-28 132-90 132-176V78L180 28Z"
          fill="url(#asa-shield-fill)"
          stroke="url(#asa-shield-edge)"
          strokeWidth="3"
          filter="url(#asa-glow)"
        />
        <circle cx="180" cy="168" r="46" fill="none" stroke="#01A8D2" strokeWidth="2" opacity="0.7" />
        <circle cx="180" cy="168" r="18" fill="#01A8D2" />
        <path d="M180 186v38" stroke="#7FD7EA" strokeWidth="2" />
        <rect x="118" y="232" width="124" height="36" rx="8" fill="rgba(1,168,210,0.16)" stroke="#01A8D2" />
        <text x="180" y="255" textAnchor="middle" fill="#E8F7FB" fontSize="13" fontFamily="Sora, sans-serif">
          Human review
        </text>
        <path d="M92 292h176" stroke="rgba(255,255,255,0.18)" />
        <text x="180" y="318" textAnchor="middle" fill="#C9D7EA" fontSize="12" fontFamily="Inter, sans-serif">
          Drafts only · no live action
        </text>
      </svg>
      <span className="asa-orbit asa-orbit-a" />
      <span className="asa-orbit asa-orbit-b" />
    </div>
  );
}

export function AiSecurityAgentsDetail({
  service,
  related,
  crumbs,
}: {
  service: Service;
  related: Service[];
  crumbs: Crumb[];
}) {
  const pricing = service.pricingLineId ? pricingLineById(service.pricingLineId) : undefined;

  return (
    <div className="asa-page">
      <StructuredData data={[breadcrumbNode(crumbs), serviceNode(service, pricing)]} />
      <FaqStructuredData items={service.faqs} />

      <section className="asa-hero">
        <div className="asa-hero-aurora" aria-hidden="true" />
        <div className="asa-hero-grid" aria-hidden="true" />
        <div className="asa-hero-noise" aria-hidden="true" />
        <Container className="asa-hero-inner">
          <Breadcrumbs items={crumbs} onDark />
          <div className="asa-hero-layout">
            <div>
              <p className="asa-kicker">Bounded security support · human review first</p>
              <h1>{service.h1}</h1>
              <p className="asa-lede">
                AI security agents for small and mid-size businesses: alert triage, threat investigation summaries and
                compliance evidence drafting. Every output is a draft for a person. The agent never acts on systems, never
                closes alerts alone and never changes settings.
              </p>
              <div className="asa-hero-cta">
                <Link href="/book-consultation/" className="btn btn-blue" data-cta="asa_book">
                  Book a 15-min scoping call
                  <ArrowIcon />
                </Link>
                <Link href="/free-website-audit/" className="btn btn-white" data-cta="asa_free_audit">
                  Free website audit
                  <ArrowIcon />
                </Link>
              </div>
              <p className="svc-detail-price">
                <strong>Starting at $50</strong>
                <span>AI Discovery. Published tiers below — final price depends on scope agreed in writing.</span>
              </p>
              <p className="asa-hero-note">
                Published tiers: Discovery $50 · Build $200 · Operate $100/mo. Worldwide delivery. A call is not a contract.
              </p>
            </div>
            <ShieldVisual />
          </div>
        </Container>
      </section>

      <ServiceEngageBand placement="top" pricing={pricing} tiersHref="#pricing" />

      <section className="asa-section" aria-labelledby="asa-problem-heading">
        <Container>
          <Reveal>
            <p className="asa-section-kicker">The pressure</p>
            <h2 id="asa-problem-heading">Alerts, staffing and evidence work do not wait</h2>
            <p className="asa-section-copy">
              The useful job is a first-pass draft from sources you already trust — not an agent that decides on its own.
            </p>
          </Reveal>
          <div className="asa-problem-grid">
            {aiSecurityProblems.map((item, index) => (
              <Reveal key={item.title} className="asa-stagger" variant="rise">
                <article className="asa-glass" style={{ ["--asa-i" as string]: index }}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="asa-section asa-section-mist" aria-labelledby="asa-fit-heading">
        <Container>
          <Reveal>
            <p className="asa-section-kicker">Fit</p>
            <h2 id="asa-fit-heading">Who it is for, and what it is not for</h2>
          </Reveal>
          <div className="asa-fit-grid">
            <Reveal>
              <article className="asa-fit-card">
                <h3>A good fit when</h3>
                <ul>
                  {aiSecurityFit.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
            <Reveal>
              <article className="asa-fit-card asa-fit-card-no">
                <h3>Not a fit when</h3>
                <ul>
                  {aiSecurityNotFit.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="asa-section asa-section-navy" aria-labelledby="asa-jobs-heading">
        <Container>
          <Reveal>
            <p className="asa-section-kicker asa-kicker-on-dark">Five bounded jobs</p>
            <h2 id="asa-jobs-heading">What the agent may draft</h2>
            <p className="asa-section-copy asa-copy-on-dark">
              Each job ends in a summary a person can check. None of them authorize the agent to act on systems.
            </p>
          </Reveal>
          <ol className="asa-jobs is-drawn">
            {aiSecurityJobs.map((job, index) => (
              <li key={job.id} className="asa-job" style={{ ["--asa-i" as string]: index }}>
                <span className="asa-job-index">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{job.title}</h3>
                  <p>{job.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="pricing" className="asa-section" aria-labelledby="asa-how-heading">
        <Container>
          <Reveal>
            <p className="asa-section-kicker">How it works</p>
            <h2 id="asa-how-heading">Discovery $50, then Build $200, then Operate $100/mo</h2>
            <p className="asa-section-copy">
              Written scope comes first. If Discovery shows the job does not make sense, work can stop there.
            </p>
          </Reveal>
          <div className="asa-tier-grid">
            {aiSecuritySteps.map((step, index) => (
              <Reveal key={step.name}>
                <article className={`asa-tier${index === 1 ? " asa-tier-featured" : ""}`}>
                  <span className="asa-tier-border" aria-hidden="true" />
                  <p className="asa-tier-name">{step.name}</p>
                  <p className="asa-tier-price">{step.price}</p>
                  <p>{step.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="asa-section asa-section-mist" aria-labelledby="asa-why-heading">
        <Container>
          <Reveal>
            <p className="asa-section-kicker">Why QNVO</p>
            <h2 id="asa-why-heading">Security-minded engineering with a review step</h2>
          </Reveal>
          <div className="asa-why-grid">
            {aiSecurityWhy.map((item) => (
              <Reveal key={item.title}>
                <article className="asa-glass asa-glass-light">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="asa-section" aria-labelledby="asa-tools-heading">
        <Container>
          <Reveal>
            <article className="asa-tools">
              <p className="asa-section-kicker">Access</p>
              <h2 id="asa-tools-heading">Approved tools and data only</h2>
              <p>
                The agent works with existing tools and data you authorize. Access is limited to the written scope, starts
                from least privilege, and can stay read-only while drafts are reviewed. It does not receive a standing
                right to change settings, close alerts or reach systems outside that list.
              </p>
            </article>
          </Reveal>
        </Container>
      </section>

      {related.length ? (
        <section className="asa-section asa-section-mist" aria-labelledby="asa-related-heading">
          <Container>
            <Reveal>
              <p className="asa-section-kicker">Related</p>
              <h2 id="asa-related-heading">Nearby service pages</h2>
            </Reveal>
            <div className="asa-related-grid">
              {related.map((item) => (
                <ServiceCard key={item.slug} service={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="asa-section" aria-labelledby="asa-faq-heading">
        <Container>
          <Reveal>
            <p className="asa-section-kicker">FAQ</p>
            <h2 id="asa-faq-heading">Questions about scope, data and cost</h2>
          </Reveal>
          <div className="asa-faq">
            <FaqList items={service.faqs} />
          </div>
        </Container>
      </section>

      <ServiceEngageBand placement="bottom" pricing={pricing} tiersHref="#pricing" />

      <Cta
        title="Scope a bounded security-agent job"
        body="Book a 15-minute call or send a note. A conversation is not a quote, a contract or a promise that an agent will run security on its own."
        contactHref={contactHref({ service: "ai-security-agents" })}
      />
    </div>
  );
}
