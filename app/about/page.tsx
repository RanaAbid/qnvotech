import Link from "next/link";
import { Cta } from "@/components/Cta";
import { InnerPage } from "@/components/InnerPage";
import { Reveal } from "@/components/Motion";
import { OptimizedImage } from "@/components/OptimizedImage";
import { Container, LinkedProse, TextLink } from "@/components/ui";
import {
  aboutCertifications,
  aboutDifferentiators,
  aboutIntro,
  aboutPractice,
  aboutPullQuote,
  aboutStandards,
  certificationMark,
} from "@/content/about";
import { processSteps } from "@/lib/data";
import { pageMetadata, webPageNode } from "@/lib/seo";
import { tagline } from "@/lib/site";
import { contactHref } from "@/lib/contact-links";

const aboutTitle = "About Our Software and AI Firm | QNVO Technologies";
const aboutDescription =
  "About QNVO Technologies — approach, standards and written scope. No invented client counts or office addresses on this page.";

export const metadata = pageMetadata({
  title: aboutTitle,
  description: aboutDescription,
  path: "/about/",
});

const letters = [
  {
    term: "Quality",
    detail: "Requirements and review points are written down before build work is treated as agreed.",
  },
  {
    term: "Next-Gen",
    detail: "Current software and AI are used where they fit the task, with a person able to check the result.",
  },
  {
    term: "Vision",
    detail: "A system is described in terms of the people who will use it, not only the tools used to build it.",
  },
  {
    term: "Operations",
    detail: "Software is discussed in the context of day-to-day work: the steps, the data and the hand-off.",
  },
];

export default function AboutPage() {
  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "About", path: "/about/" },
      ]}
      eyebrow={aboutIntro.eyebrow}
      title="About QNVO Technologies"
      lede={
        <LinkedProse
          tone="on-dark"
          text="QNVO Technologies is a technology services company for software, AI, web, ecommerce, cloud and related work. This page states how we talk about that work — without inventing client proof or office addresses. Starter prices are published on /pricing/."
        />
      }
      extraGraph={[
        webPageNode({
          name: "About QNVO Technologies",
          description: aboutDescription,
          path: "/about/",
          type: "AboutPage",
        }),
      ]}
    >
      <section className="about-who about-who--editorial" aria-labelledby="about-who-heading">
        <Container className="about-who__grid">
          <Reveal variant="left" className="about-who__copy">
            <p className="anim-eyebrow eyebrow">{aboutIntro.eyebrow}</p>
            <h2 id="about-who-heading" className="anim-title about-who__title">
              {aboutIntro.title}
            </h2>
            <div className="anim-copy about-who__body">
              {aboutIntro.body.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>
                  <LinkedProse text={paragraph} />
                </p>
              ))}
            </div>
            <p className="anim-cta about-who__links">
              <TextLink href={contactHref({ topic: "about" })} arrow>
                Discuss a project
              </TextLink>
              <TextLink href="/how-we-deliver/" arrow>
                Read the process
              </TextLink>
            </p>
          </Reveal>

          <Reveal variant="right" className="about-who__aside">
            <aside className="about-brand-panel">
              <div className="about-brand-panel__mark" aria-hidden="true">
                <span>Q</span>
                <span>N</span>
                <span>V</span>
                <span>O</span>
              </div>
              <div className="about-brand-panel__logo-wrap">
                <OptimizedImage
                  base="/logo/qnvo-logo-full-lockup-transparent"
                  alt="QNVO Technologies"
                  width={1600}
                  height={1067}
                  sizes="(min-width: 1024px) 320px, min(720px, 92vw)"
                  unoptimized
                  className="about-brand-panel__logo"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
              <p className="about-brand-panel__tagline">{tagline}</p>
              <p className="about-brand-panel__chip">Written scope first</p>
            </aside>
          </Reveal>
        </Container>
      </section>

      <section className="about-quote-band" aria-label="Pull quote">
        <div className="about-quote-band__stage" aria-hidden="true">
          <span className="about-quote-band__orb about-quote-band__orb--a" />
          <span className="about-quote-band__orb about-quote-band__orb--b" />
          <span className="about-quote-band__orb about-quote-band__orb--c" />
          <span className="about-quote-band__sheen" />
          <span className="about-quote-band__grid" />
        </div>
        <Container className="about-quote-band__inner">
          <Reveal variant="blur">
            <blockquote className="about-quote about-quote--hero">
              <span className="about-quote__glyph" aria-hidden="true">
                “
              </span>
              <div className="about-quote__content">
                <p className="about-quote__eyebrow">How we talk about work</p>
                <p className="about-quote__text">{aboutPullQuote}</p>
              </div>
            </blockquote>
          </Reveal>
        </Container>
      </section>

      <section className="about-name-band" aria-labelledby="about-name-heading">
        <div className="about-name-band__stage" aria-hidden="true">
          <span className="about-name-band__orb about-name-band__orb--a" />
          <span className="about-name-band__orb about-name-band__orb--b" />
          <span className="about-name-band__orb about-name-band__orb--c" />
        </div>
        <Container className="about-name-band__inner">
          <Reveal>
            <div className="about-name-band__intro">
              <p className="anim-eyebrow eyebrow">The name</p>
              <h2 id="about-name-heading" className="anim-title about-section-title">
                What QNVO stands for
              </h2>
              <p className="anim-copy about-section-lede">
                Quality • Next-Gen • Vision • Operations — four words that frame how work is discussed on this site.
              </p>
            </div>
          </Reveal>
          <Reveal className="about-letter-rail stagger-host" variant="rise">
            {letters.map((item) => (
              <article key={item.term} className="about-letter">
                <span className="about-letter__glow" aria-hidden="true" />
                <span className="about-letter__glyph" aria-hidden="true">
                  {item.term.slice(0, 1)}
                </span>
                <div className="about-letter__body">
                  <h3>{item.term}</h3>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="about-diff" aria-labelledby="about-diff-heading">
        <Container>
          <Reveal>
            <div className="about-diff__intro">
              <p className="anim-eyebrow eyebrow">Approach</p>
              <h2 id="about-diff-heading" className="anim-title about-section-title">
                What actually makes this different
              </h2>
              <p className="anim-copy about-section-lede">
                Not a buzzword list — the practices this site commits to in public. None of these items invent
                headcount, ratings or 24/7 coverage.
              </p>
            </div>
          </Reveal>
          <Reveal className="about-diff__list stagger-host" variant="rise">
            {aboutDifferentiators.map((item, index) => (
              <article key={item.title} className="about-pillar">
                <span className="about-pillar__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="about-standards" aria-labelledby="about-standards-heading">
        <div className="about-standards__stage" aria-hidden="true">
          <span className="about-standards__orb about-standards__orb--a" />
          <span className="about-standards__orb about-standards__orb--b" />
          <span className="about-standards__orb about-standards__orb--c" />
          <span className="about-standards__sheen" />
          <span className="about-standards__grid-fx" />
        </div>
        <Container className="about-standards__inner">
          <Reveal>
            <p className="anim-eyebrow eyebrow about-standards__eyebrow">Standards</p>
            <h2
              id="about-standards-heading"
              className="anim-title about-section-title about-section-title--on-dark"
            >
              The standards we hold the conversation to
            </h2>
            <p className="anim-copy about-section-lede about-section-lede--on-dark">
              These are working rules for how QNVO Technologies talks about delivery — not marketing awards or
              invented client scores.
            </p>
          </Reveal>
          <Reveal className="about-standards__grid stagger-host" variant="rise">
            {aboutStandards.map((item, index) => (
              <article key={item.title} className="about-standard-card">
                <span className="about-standard-card__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="about-certs" aria-labelledby="about-certs-heading">
        <div className="about-certs__stage" aria-hidden="true">
          <span className="about-certs__orb about-certs__orb--a" />
          <span className="about-certs__orb about-certs__orb--b" />
          <span className="about-certs__grid-fx" />
        </div>
        <Container className="about-certs__inner">
          <Reveal>
            <div className="about-certs__header">
              <div className="about-certs__copy">
                <p className="anim-eyebrow eyebrow">{aboutCertifications.eyebrow}</p>
                <h2 id="about-certs-heading" className="anim-title about-section-title">
                  {aboutCertifications.title}
                </h2>
                <p className="anim-copy about-section-lede">{aboutCertifications.intro}</p>
              </div>
              <p className="anim-cta about-certs__cta">
                <a
                  href={aboutCertifications.profileUrl}
                  className="about-certs__cta-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                >
                  {aboutCertifications.profileLabel}
                  <span aria-hidden="true" className="about-certs__cta-arrow">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal className="about-certs__issuers stagger-host" variant="rise">
            <ul className="about-certs__issuer-row">
              {aboutCertifications.issuers.map((issuer) => (
                <li key={issuer.id}>
                  <span className={`about-certs__issuer about-certs__issuer--${issuer.id.toLowerCase()}`}>
                    <span className="about-certs__issuer-mark" aria-hidden="true">
                      {issuer.mark}
                    </span>
                    <span>{issuer.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="about-certs__list stagger-host" variant="rise">
            <ul className="about-certs__grid">
              {aboutCertifications.badges.map((badge) => (
                <li key={badge.href}>
                  <a
                    href={badge.href}
                    className={`about-certs__card about-certs__card--${badge.issuer.toLowerCase()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                  >
                    <span className="about-certs__card-mark" aria-hidden="true">
                      {certificationMark(badge.issuer)}
                    </span>
                    <span className="about-certs__card-body">
                      <span className="about-certs__card-top">
                        <span className="about-certs__card-issuer">{badge.issuer}</span>
                        <span className="about-certs__card-year">{badge.year}</span>
                      </span>
                      <span className="about-certs__card-name">{badge.name}</span>
                      <span className="about-certs__card-hint">
                        Verified on Credly
                        <span aria-hidden="true" className="about-certs__card-arrow">
                          →
                        </span>
                      </span>
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="about-practice" aria-labelledby="about-practice-heading">
        <Container className="about-practice__grid">
          <Reveal variant="left" className="about-practice__copy">
            <p className="anim-eyebrow eyebrow">{aboutPractice.kicker}</p>
            <h2 id="about-practice-heading" className="anim-title about-section-title">
              {aboutPractice.title}
            </h2>
            <p className="anim-copy about-section-lede">{aboutPractice.body}</p>
            <p className="anim-cta mt-8">
              <Link href="/how-we-deliver/" className="btn btn-blue">
                How we deliver
              </Link>
            </p>
          </Reveal>
          <Reveal variant="right" className="about-practice__steps">
            <ol className="about-process-list">
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <Cta
        title="Ready to discuss a project?"
        body="Describe the users, the data and the systems involved. A message starts a conversation. It is not a quote or a contract."
        contactHref={contactHref({ topic: "about" })}
      />
    </InnerPage>
  );
}
