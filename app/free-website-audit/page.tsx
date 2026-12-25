import dynamic from "next/dynamic";
import { InnerPage } from "@/components/InnerPage";
import { Reveal } from "@/components/Motion";
import { Container, TextLink } from "@/components/ui";
import { auditChecks, auditDeliverables, auditFaqs } from "@/content/leads";
import { faqNode, pageMetadata, webPageNode } from "@/lib/seo";
import { absoluteUrl, publicEmail } from "@/lib/site";

const AuditForm = dynamic(() => import("@/components/AuditForm").then((mod) => mod.AuditForm), {
  loading: () => <p className="rounded-2xl border border-navy/10 bg-white p-6 text-slate">Loading the audit form…</p>,
});

const title = "Free Website Audit for Speed and Indexation | QNVO Technologies";
const description =
  "Request a free website audit from QNVO Technologies — speed, indexation, schema, links and mobile. Written reply in 24–48 hours. Paid SEO Audit is $50.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/free-website-audit/",
});

function safeSiteKey(): string {
  const value = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  return /^[A-Za-z0-9_-]{10,200}$/.test(value) ? value : "";
}

export default function FreeWebsiteAuditPage() {
  const siteKey = safeSiteKey();
  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Free website audit", path: "/free-website-audit/" },
      ]}
      eyebrow="Lead magnet"
      title="Free website audit"
      lede="Share your public URL and the biggest problem. You get a short written audit in 24–48 hours — not a redesign proposal or a ranking promise."
      extraGraph={[
        webPageNode({
          name: "Free website audit",
          description,
          path: "/free-website-audit/",
          type: "WebPage",
        }),
        {
          "@type": "Service",
          name: "Free website audit",
          provider: { "@type": "Organization", name: "QNVO Technologies", email: publicEmail },
          areaServed: "Worldwide",
          description,
          url: absoluteUrl("/free-website-audit/"),
        },
        faqNode([...auditFaqs]),
      ]}
    >
      <section className="lead-stage lead-stage--audit">
        <div className="lead-consult-bg" aria-hidden="true">
          <div className="lead-consult-bg__wash" />
          <div className="lead-consult-bg__panel" />
        </div>

        <Container className="relative z-[1]">
          <div className="lead-consult-layout">
            <Reveal variant="left" className="lead-consult-layout__col">
              <div className="lead-audit-form">
                <p className="lead-stage__eyebrow">Start here</p>
                <h2 className="lead-audit-form__title">Request the audit</h2>
                <p className="lead-audit-form__lede">Takes under a minute. We reply within 24–48 hours.</p>
                <AuditForm siteKey={siteKey} />
                <p className="lead-audit-form__note">
                  Prefer email? Write to <TextLink href={`mailto:${publicEmail}`}>{publicEmail}</TextLink>.
                </p>
              </div>
            </Reveal>

            <Reveal variant="right" className="lead-consult-layout__col">
              <div className="lead-checklist lead-checklist--panel">
                <p className="lead-stage__eyebrow">What we check</p>
                <h2 className="lead-checklist__title">Five technical areas</h2>
                <ol className="lead-checklist__list lead-checklist__list--fill">
                  {auditChecks.map((item, index) => (
                    <li key={item.title} className="lead-checklist__item" style={{ ["--i" as string]: index }}>
                      <span className="lead-checklist__num">0{index + 1}</span>
                      <div>
                        <h3 className="lead-checklist__item-title">{item.title}</h3>
                        <p className="lead-checklist__item-body">{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="lead-deliver">
        <Container className="lead-deliver__grid">
          <Reveal variant="blur">
            <p className="eyebrow">What you get</p>
            <h2 className="lead-deliver__title">After you submit</h2>
          </Reveal>
          <Reveal>
            <ul className="lead-deliver__list">
              {auditDeliverables.map((line, index) => (
                <li key={line} style={{ ["--i" as string]: index }}>
                  {line}
                </li>
              ))}
            </ul>
            <p className="lead-deliver__cta">
              Want a live conversation first?{" "}
              <TextLink href="/book-consultation/" arrow>
                Book a consultation
              </TextLink>
              .
            </p>
          </Reveal>
        </Container>
      </section>
    </InnerPage>
  );
}
