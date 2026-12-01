import Link from "next/link";
import { Container } from "@/components/ui";
import type { Faq } from "@/lib/data";
import { FadeIn } from "./FadeIn";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HomeFaq({ items }: { items: Faq[] }) {
  return (
    <section className="qx-faq" aria-labelledby="home-faq-heading">
      <Container>
        <div className="qx-faq__layout">
          <FadeIn>
            <p className="qx-kicker">Questions</p>
            <h2 id="home-faq-heading" className="qx-title">
              Straight answers
            </h2>
            <Link href="/faq/" className="qx-link">
              Read all frequently asked questions
              <Arrow />
            </Link>
          </FadeIn>

          <FadeIn delay={0.1} className="qx-faq__list">
            {items.map((item) => (
              <details key={item.question} className="qx-faq__item">
                <summary>
                  <span>{item.question}</span>
                  <span className="qx-faq__mark" aria-hidden="true">
                    <span className="qx-faq__plus">+</span>
                    <span className="qx-faq__minus">−</span>
                  </span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
