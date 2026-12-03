import dynamic from "next/dynamic";
import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { LeadAtmosphere } from "@/components/LeadAtmosphere";
import { Reveal } from "@/components/Motion";
import { Container, TextLink } from "@/components/ui";
import { auditChecks, auditDeliverables, auditFaqs } from "@/content/leads";
import { faqNode, pageMetadata, webPageNode } from "@/lib/seo";
import { absoluteUrl, publicEmail } from "@/lib/site";

const AuditForm = dynamic(() => import("@/components/AuditForm").then((mod) => mod.AuditForm), {
  loading: () => <p className="rounded-2xl border border-navy/10 bg-white p-6 text-slate">Loading the audit form…</p>,
});

const title = "Free Website Audit | QNVO Technologies";
const description =
  "Request a free website audit from QNVO Technologies — speed, indexation, schema, links and mobile. Short written reply in 24–48 hours.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/free-website-audit/",
});

export default function FreeWebsiteAuditPage() {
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
        <LeadAtmosphere tone="warm" />
        <Container className="relative z-[1] grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <Reveal variant="left" className="lead-form-shell">
            <p className="lead-stage__eyebrow">Start here</p>
            <h2 className="lead-stage__title mt-2 font-display text-[1.65rem] font-bold text-navy md:text-[2rem]">Request the audit</h2>
            <p className="lead-stage__copy mt-3 mb-6 max-w-md text-slate">Takes under a minute. We reply within 24–48 hours.</p>
            <AuditForm />
            <p className="mt-4 text-sm text-slate">
              Prefer email? Write to <TextLink href={`mailto:${publicEmail}`}>{publicEmail}</TextLink>.
            </p>
          </Reveal>

          <Reveal variant="right">
            <div className="lead-checklist">
              <p className="lead-stage__eyebrow">What we check</p>
              <h2 className="mt-2 font-display text-[1.65rem] font-bold text-navy md:text-[2rem]">Five technical areas</h2>
              <ol className="lead-checklist__list mt-8">
                {auditChecks.map((item, index) => (
                  <li key={item.title} className="lead-checklist__item" style={{ ["--i" as string]: index }}>
                    <span className="lead-checklist__num">0{index + 1}</span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-navy">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-slate">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="lead-deliver bg-white py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-end">
          <Reveal variant="blur">
            <p className="eyebrow">What you get</p>
            <h2 className="mt-3 font-display text-[1.75rem] font-bold text-navy md:text-[2rem]">After you submit</h2>
          </Reveal>
          <Reveal>
            <ul className="lead-deliver__list">
              {auditDeliverables.map((line, index) => (
                <li key={line} style={{ ["--i" as string]: index }}>
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-slate">
              Want a live conversation first?{" "}
              <Link href="/book-consultation/" className="font-semibold text-navy underline decoration-blue/50 underline-offset-4">
                Book a consultation
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>
    </InnerPage>
  );
}
