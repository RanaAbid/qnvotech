import Link from "next/link";
import { MotionGate } from "@/components/MotionGate";
import { Reveal } from "@/components/Motion";
import { Container } from "@/components/ui";
import { faqs } from "@/lib/data";

function FaqAtmosphere() {
  return (
    <div className="home-faq__atmosphere" aria-hidden="true">
      <div className="home-faq__wash" />
      <div className="home-faq__orb home-faq__orb--a" />
      <div className="home-faq__orb home-faq__orb--b" />
      <div className="home-faq__orb home-faq__orb--c" />
      <div className="home-faq__beam" />
      <div className="home-faq__marks">
        <span>?</span>
        <span>?</span>
        <span>?</span>
      </div>
    </div>
  );
}

export function HomeFaq() {
  const items = faqs.slice(0, 3);

  return (
    <section className="home-faq" aria-labelledby="home-faq-heading">
      <MotionGate />
      <FaqAtmosphere />
      <Container className="relative z-[1]">
        <div className="home-faq__layout">
          <Reveal variant="left" className="home-faq__intro">
            <p className="anim-eyebrow home-faq__eyebrow">Questions</p>
            <h2 id="home-faq-heading" className="anim-title home-faq__title font-display text-[1.85rem] font-bold leading-tight md:text-4xl">
              Straight answers
            </h2>
            <p className="anim-copy home-faq__lede mt-4 text-lg leading-relaxed">
              Short, factual replies about what QNVO Technologies does — no invented rankings or client lists.
            </p>
            <Link href="/faq/" className="btn btn-blue home-faq__cta mt-8">
              Read all FAQs
            </Link>
          </Reveal>

          <Reveal className="stagger-host home-faq__list" variant="scale">
            {items.map((item, index) => (
              <details key={item.question} className="home-faq-item group">
                <summary className="home-faq-item__summary">
                  <span className="home-faq-item__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="home-faq-item__q">{item.question}</span>
                  <span className="home-faq-item__icon" aria-hidden="true">
                    <span className="home-faq-item__plus" />
                  </span>
                </summary>
                <div className="home-faq-item__panel">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
