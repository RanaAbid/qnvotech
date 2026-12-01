import Link from "next/link";
import { Container } from "@/components/ui";
import { PictureFill } from "@/components/OptimizedImage";
import { publicEmail } from "@/lib/site";
import { FadeIn } from "./FadeIn";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HomeCta() {
  return (
    <section className="qx-cta" aria-labelledby="cta-heading">
      <div className="qx-cta__media" aria-hidden="true">
        <PictureFill
          base="/images/hero-team"
          alt=""
          sizes="100vw"
          responsive
          width={1600}
          height={1067}
          className="qx-cta__photo"
        />
        <div className="qx-cta__veil" />
        <div className="qx-cta__signal" />
      </div>

      <Container className="qx-cta__inner">
        <FadeIn>
          <p className="qx-kicker qx-kicker--light">Contact</p>
          <h2 id="cta-heading" className="qx-title qx-title--light qx-title--wide">
            Start with a written brief
          </h2>
          <p className="qx-lead qx-lead--light">
            Tell us what you are building. A message starts a conversation. It is not a quote or a contract. Scope,
            fees and timelines belong in a separate agreement.
          </p>
          <div className="qx-cta__actions">
            <Link href="/contact/" className="btn btn-blue qx-btn">
              Contact QNVO Technologies
              <Arrow />
            </Link>
            <a href={`mailto:${publicEmail}`} className="qx-cta__email">
              {publicEmail}
            </a>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
