import dynamic from "next/dynamic";
import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { Reveal } from "@/components/Motion";
import { Container } from "@/components/ui";
import { pageMetadata, webPageNode } from "@/lib/seo";
import { absoluteUrl, publicEmail } from "@/lib/site";

const ConsultationForm = dynamic(() => import("@/components/ConsultationForm").then((mod) => mod.ConsultationForm), {
  loading: () => <p className="rounded-2xl border border-navy/10 bg-white p-6 text-slate">Loading the booking form…</p>,
});

const title = "Book a Consultation | QNVO Technologies";
const description =
  "Book a 15-minute consultation with QNVO Technologies about AI agents, web development or technical SEO. Confirmation within 24 hours.";

const nextSteps = [
  {
    title: "Confirmation email",
    body: "Within 24 hours you get an email that confirms we received the request.",
  },
  {
    title: "15-minute call",
    body: "We propose a slot near your preferred day and time for a short scoping call.",
  },
  {
    title: "What a call is",
    body: "A conversation about fit and next written steps. It is not a quote or a contract.",
  },
];

const prepareItems = [
  "Which service line is closest (AI agent, web, or technical SEO)",
  "The systems or URL involved",
  "A preferred day or time window",
];

export const metadata = pageMetadata({
  title,
  description,
  path: "/book-consultation/",
});

function safeSiteKey(): string {
  const value = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  return /^[A-Za-z0-9_-]{10,200}$/.test(value) ? value : "";
}

export default function BookConsultationPage() {
  const siteKey = safeSiteKey();
  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Book consultation", path: "/book-consultation/" },
      ]}
      eyebrow="Booking"
      title="Book a consultation"
      lede="Tell us the service, a preferred day or time, and what you are trying to ship. We reply within 24 hours."
      extraGraph={[
        webPageNode({
          name: "Book a consultation",
          description,
          path: "/book-consultation/",
          type: "ContactPage",
        }),
        {
          "@type": "Service",
          name: "Project consultation",
          provider: { "@type": "Organization", name: "QNVO Technologies", email: publicEmail },
          areaServed: "Worldwide",
          description,
          url: absoluteUrl("/book-consultation/"),
        },
      ]}
    >
      <section className="lead-stage lead-stage--consult">
        <div className="lead-consult-bg" aria-hidden="true">
          <div className="lead-consult-bg__wash" />
          <div className="lead-consult-bg__panel" />
        </div>

        <Container className="relative z-[1]">
          <div className="lead-consult-layout">
            <Reveal variant="left" className="lead-consult-layout__col">
              <aside className="lead-rail lead-rail--fill">
                <div className="lead-rail__main">
                  <p className="lead-rail__eyebrow">What happens next</p>
                  <h2 className="lead-rail__title">After you send the form</h2>
                  <ol className="lead-rail__steps">
                    {nextSteps.map((step, index) => (
                      <li key={step.title} style={{ ["--i" as string]: index }}>
                        <span>0{index + 1}</span>
                        <div>
                          <p className="lead-rail__step-title">{step.title}</p>
                          <p className="lead-rail__step-body">{step.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="lead-rail__foot">
                  <p className="lead-rail__foot-label">What to prepare</p>
                  <ul className="lead-rail__prepare">
                    {prepareItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="lead-rail__links">
                    <Link className="qnvo-link qnvo-link--on-dark qnvo-link--arrow" href="/pricing/">
                      See USD tiers on the pricing page
                    </Link>
                    <Link className="qnvo-link qnvo-link--on-dark qnvo-link--arrow" href="/free-website-audit/">
                      Request a free website audit
                    </Link>
                    <a className="qnvo-link qnvo-link--on-dark" href={`mailto:${publicEmail}`}>
                      {publicEmail}
                    </a>
                  </div>
                </div>
              </aside>
            </Reveal>

            <Reveal variant="right" className="lead-consult-layout__col">
              <div className="lead-consult-form">
                <p className="lead-stage__eyebrow">Request a slot</p>
                <h2 className="lead-consult-form__title">Consultation form</h2>
                <p className="lead-consult-form__lede">
                  AI agents, web development or technical SEO — pick one and tell us when you are free.
                </p>
                <ConsultationForm siteKey={siteKey} />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </InnerPage>
  );
}
