import Link from "next/link";
import { PictureFill } from "@/components/OptimizedImage";
import { Container } from "@/components/ui";
import type { CaseStudy } from "@/lib/data";
import { FadeIn, Stagger, StaggerItem } from "./FadeIn";

const VISUALS: Record<string, { base: string; alt: string }> = {
  "bms-platform": {
    base: "/images/product-generic-suite",
    alt: "Business management platform interface preview",
  },
  "csm-platform": {
    base: "/images/product-securedesk",
    alt: "Cognitive security management platform interface preview",
  },
};

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HomeWork({ items }: { items: CaseStudy[] }) {
  return (
    <section className="qx-work" aria-labelledby="work-heading">
      <Container>
        <FadeIn>
          <p className="qx-kicker">Work</p>
          <h2 id="work-heading" className="qx-title qx-title--wide">
            Platforms and illustrative use cases
          </h2>
          <p className="qx-lead">
            BMS and CSM in depth, plus use-case patterns across web, software, cloud and support. Measured results are
            published only with permission.
          </p>
        </FadeIn>

        <Stagger className="qx-work__grid">
          {items.map((item) => {
            const visual = VISUALS[item.id] ?? {
              base: "/images/hero-systems",
              alt: `${item.title} visual`,
            };
            return (
              <StaggerItem key={item.id}>
                <Link href={`/case-studies/#${item.id}`} className="qx-work__card">
                  <div className="qx-work__media">
                    <PictureFill
                      base={visual.base}
                      alt={visual.alt}
                      sizes="(min-width: 900px) 40vw, 100vw"
                      width={1600}
                      height={1067}
                    />
                    <div className="qx-work__media-veil" />
                    <span className="qx-work__code">{item.code}</span>
                  </div>
                  <div className="qx-work__body">
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <span className="qx-work__more">
                      Read the {item.code} case study
                      <Arrow />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>

        <FadeIn>
          <Link href="/case-studies/#use-cases-heading" className="qx-link">
            Browse illustrative use cases
            <Arrow />
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
