import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { Container } from "@/components/ui";

export function Cta({
  title = "Discuss your project",
  body = "Tell us what you are building. A message starts a conversation. It is not a quote or a contract.",
  contactHref = "/contact/",
  foundingNote = false,
}: {
  title?: string;
  body?: string;
  contactHref?: string;
  /** Homepage only: one-line founding-client mention with link to /pricing/. */
  foundingNote?: boolean;
}) {
  return (
    <section className="bg-offwhite px-4 py-8 md:py-12" aria-labelledby="cta-heading">
      <Container>
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-white md:px-12">
            <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
            <span className="cta-orb cta-orb-a" aria-hidden="true" />
            <span className="cta-orb cta-orb-b" aria-hidden="true" />
            <div className="relative w-full">
              <h2 id="cta-heading" className="anim-title font-display text-[1.85rem] font-bold text-white md:text-4xl">
                {title}
              </h2>
              <p className="anim-copy mt-4 w-full text-lg leading-relaxed text-offwhite">{body}</p>
              {foundingNote ? (
                <p className="anim-copy mt-4 w-full text-base leading-relaxed text-offwhite">
                  Founding clients: our first three clients get 40% off any one service.{" "}
                  <Link
                    href="/pricing/"
                    className="font-semibold text-amber underline decoration-amber/70 underline-offset-[0.18em]"
                    data-cta="section_pricing"
                  >
                    See pricing
                  </Link>
                  .
                </p>
              ) : null}
              <div className="anim-cta mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/book-consultation/" className="btn btn-blue" data-cta="section_book">
                  Book a free consultation
                </Link>
                <Link href="/free-website-audit/" className="btn btn-white" data-cta="section_free_audit">
                  Free website audit
                </Link>
                <Link href={contactHref} className="btn btn-ghost" data-cta="section_contact">
                  Contact QNVO Technologies
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
