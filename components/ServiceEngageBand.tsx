import Link from "next/link";
import { Container } from "@/components/ui";
import { startingOfferForLine, type PricingLine } from "@/content/leads";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ServiceEngageBand({
  placement,
  pricing,
  tiersHref,
}: {
  placement: "top" | "bottom";
  pricing?: PricingLine;
  tiersHref?: string;
}) {
  const offer = startingOfferForLine(pricing);
  const headingId = placement === "top" ? "service-engage-top" : "service-engage-bottom";
  const priceId = `${headingId}-price`;
  const tierLink = tiersHref === "#pricing" || tiersHref === "/pricing/" ? tiersHref : undefined;

  return (
    <section className={`svc-engage svc-engage--${placement}`} aria-labelledby={headingId}>
      <Container>
        <div className={`svc-engage__panel${offer ? "" : " svc-engage__panel--audit"}`}>
          {offer ? (
            <div className="svc-engage__price">
              <p className="svc-engage__kicker">Starting price</p>
              <p className="svc-engage__figure" id={priceId}>
                <span className="sr-only">Starting price </span>
                <span aria-hidden="true">$</span>
                <span className="svc-engage__amount">{offer.priceUsd}</span>
                {offer.billing === "month" ? <span className="svc-engage__period">/mo</span> : null}
                <span className="sr-only"> USD</span>
              </p>
              <p className="svc-engage__tier">{offer.label}</p>
              <p className="svc-engage__note">
                Final price depends on scope agreed in writing.
                {tierLink ? (
                  <>
                    {" "}
                    <Link href={tierLink} className="svc-engage__tiers">
                      See published tiers
                    </Link>
                  </>
                ) : null}
              </p>
            </div>
          ) : (
            <div className="svc-engage__price">
              <p className="svc-engage__kicker">Engagement</p>
              <p className="svc-engage__scope">Fees agreed in writing</p>
              <p className="svc-engage__note">
                This service has no published package price. The written agreement names the fee before work starts.
              </p>
            </div>
          )}

          <div className="svc-engage__audit">
            <h2 id={headingId} className="svc-engage__title">
              Free website audit
            </h2>
            <p className="svc-engage__copy">
              A short written review of speed, indexation, schema, links and mobile layout. Reply in 24–48 hours.
            </p>
            <Link
              href="/free-website-audit/"
              className="btn btn-blue svc-engage__cta"
              aria-describedby={offer ? priceId : undefined}
            >
              Request the free audit
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
