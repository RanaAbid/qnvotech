import dynamic from "next/dynamic";
import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { LeadAtmosphere } from "@/components/LeadAtmosphere";
import { Reveal } from "@/components/Motion";
import { Container, TextLink } from "@/components/ui";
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

export const metadata = pageMetadata({
  title,
  description,
  path: "/book-consultation/",
});

export default function BookConsultationPage() {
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
        <LeadAtmosphere tone="deep" />
        <Container className="relative z-[1] grid items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <Reveal variant="left">
            <aside className="lead-rail">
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
              <p className="lead-rail__note">
                Prefer a written audit first?{" "}
                <Link href="/free-website-audit/">Request a free website audit</Link>.
              </p>
              <p className="lead-rail__note">
                Public inbox:{" "}
                <a href={`mailto:${publicEmail}`}>{publicEmail}</a>
              </p>
            </aside>
          </Reveal>

          <Reveal variant="right" className="lead-form-shell">
            <p className="lead-stage__eyebrow">Request a slot</p>
            <h2 className="lead-stage__title mt-2 font-display text-[1.65rem] font-bold text-navy md:text-[2rem]">Consultation form</h2>
            <p className="lead-stage__copy mt-3 mb-6 max-w-md text-slate">AI agents, web development or technical SEO — pick one and tell us when you are free.</p>
            <ConsultationForm />
            <p className="mt-4 text-sm text-slate">
              See USD tiers on the <TextLink href="/pricing/">pricing page</TextLink>.
            </p>
          </Reveal>
        </Container>
      </section>
    </InnerPage>
  );
}
