import Link from "next/link";
import { PictureFill } from "@/components/OptimizedImage";
import { Container } from "@/components/ui";
import { processSteps } from "@/lib/data";
import { FadeIn, Stagger, StaggerItem } from "./FadeIn";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HomeScope() {
  return (
    <section className="qx-scope" aria-labelledby="about-heading">
      <Container>
        <div className="qx-scope__grid">
          <FadeIn className="qx-scope__visual">
            <div className="qx-scope__frame">
              <PictureFill
                base="/images/hero-systems"
                alt="Technology team reviewing scoped systems work"
                sizes="(min-width: 960px) 44vw, 100vw"
                width={1600}
                height={1067}
              />
              <div className="qx-scope__frame-veil" />
            </div>
          </FadeIn>

          <div className="qx-scope__content">
            <FadeIn>
              <p className="qx-kicker">Method</p>
              <h2 id="about-heading" className="qx-title">
                Technology services for businesses that want a written scope
              </h2>
              <p className="qx-lead">
                The work starts with the users, the data, and the systems you already run. Fees, timelines, and
                deliverables belong in an agreement, not in a slogan.
              </p>
              <Link href="/about/" className="qx-link">
                Read about QNVO Technologies
                <Arrow />
              </Link>
            </FadeIn>

            <Stagger className="qx-scope__steps">
              {processSteps.slice(0, 3).map((step, index) => (
                <StaggerItem key={step.title}>
                  <article className="qx-scope__step">
                    <span className="qx-scope__num">0{index + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </section>
  );
}
