import Link from "next/link";
import { Container } from "@/components/ui";
import { FadeIn, Stagger, StaggerItem } from "./FadeIn";

type IndustryItem = {
  slug: string;
  title: string;
  card: string;
};

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HomeIndustries({ items }: { items: IndustryItem[] }) {
  return (
    <section className="qx-industries" aria-labelledby="industries-heading">
      <Container>
        <FadeIn>
          <p className="qx-kicker">Industries</p>
          <h2 id="industries-heading" className="qx-title qx-title--wide">
            Sector constraints shape the scope
          </h2>
          <p className="qx-lead">
            Banking, retail, healthcare, public sector, SaaS and more — each page explains realities and related
            services without inventing client logos.
          </p>
          <p className="qx-industries__meta">{items.length} sectors mapped</p>
        </FadeIn>

        <Stagger className="qx-industries__grid">
          {items.map((item) => (
            <StaggerItem key={item.slug}>
              <Link href={`/industries/${item.slug}/`} className="qx-industry">
                <h3>{item.title}</h3>
                <p>{item.card}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeIn>
          <Link href="/industries/" className="qx-link">
            Browse all industries
            <Arrow />
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
