import Link from "next/link";
import { PictureFill } from "@/components/OptimizedImage";
import { Container } from "@/components/ui";
import { productsInOrder } from "@/content/products";
import { tagline } from "@/lib/site";
import { FadeIn } from "./FadeIn";

const CHIP_LABELS = tagline
  .split("•")
  .map((part) => part.trim())
  .filter(Boolean);

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Collaborative-space / tech-hub band — layout inspired by SPINN Labs, copy from QNVO products + tagline. */
export function HomeHub() {
  const productCount = productsInOrder().length;

  return (
    <section className="qx-hub" aria-labelledby="hub-heading">
      <div className="qx-hub__photo" aria-hidden="true">
        <PictureFill
          base="/images/hero-team"
          alt=""
          sizes="100vw"
          responsive
          width={1600}
          height={1067}
          className="qx-hub__photo-img"
        />
        <div className="qx-hub__shade" />
        <span className="qx-hub__orb qx-hub__orb--a" />
        <span className="qx-hub__orb qx-hub__orb--b" />
      </div>

      <Container className="qx-hub__inner">
        <FadeIn className="qx-hub__panel">
          <div className="qx-hub__beacon" aria-hidden="true">
            <span className="qx-hub__halo" />
            <span className="qx-hub__halo qx-hub__halo--late" />
            <span className="qx-hub__orbit">
              <i />
              <i />
              <i />
            </span>
            <div className="qx-hub__beacon-media">
              <PictureFill
                base="/images/hero-systems"
                alt=""
                sizes="128px"
                responsive={false}
                width={128}
                height={128}
              />
            </div>
          </div>

          <div className="qx-hub__copy">
            <p className="qx-hub__kicker">
              <span className="qx-hub__live" aria-hidden="true" />
              Collaborative space
            </p>
            <h2 id="hub-heading" className="qx-hub__title">
              Technology hub for products, AI agents and written delivery
            </h2>
            <span className="qx-hub__rule" aria-hidden="true" />
            <p className="qx-hub__lead">
              {productCount} QNVO products across POS, WhatsApp AI, helpdesk, voice and operations — discussed against a
              written scope, with handover your team can operate. This is a product and services workspace, not a
              membership club or invented client community.
            </p>
            <div className="qx-hub__rail">
              <span className="qx-hub__rail-glow" aria-hidden="true" />
              <ul className="qx-hub__chips">
                {CHIP_LABELS.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
            </div>
            <Link href="/products/" className="qx-hub__cta">
              Explore QNVO products
              <Arrow />
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
