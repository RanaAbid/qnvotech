import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { ReviewSlider } from "@/components/ReviewSlider";
import { Container, TextLink } from "@/components/ui";
import { contactHref } from "@/lib/contact-links";
import {
  clientReviews,
  fiverrAggregate,
  freelancerAggregate,
  reviewAggregate,
} from "@/content/reviews";

type Props = {
  variant?: "home" | "page";
};

function StarRow({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="review-stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.min(1, Math.max(0, rating - index));
        const state = fill >= 0.999 ? "is-filled" : fill > 0.05 ? "is-partial" : "";
        return (
          <span key={index} className={`review-stars__slot ${state}`.trim()}>
            <svg className="review-stars__icon review-stars__icon--empty" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
              <path
                fill="currentColor"
                d="M10 1.5l2.35 4.76 5.25.76-3.8 3.7.9 5.24L10 13.77l-4.7 2.49.9-5.24-3.8-3.7 5.25-.76L10 1.5z"
              />
            </svg>
            {fill > 0.05 ? (
              <span className="review-stars__fill" style={{ width: `${fill * 100}%` }}>
                <svg className="review-stars__icon review-stars__icon--full" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
                  <path
                    fill="currentColor"
                    d="M10 1.5l2.35 4.76 5.25.76-3.8 3.7.9 5.24L10 13.77l-4.7 2.49.9-5.24-3.8-3.7 5.25-.76L10 1.5z"
                  />
                </svg>
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}

export function ReviewsShowcase({ variant = "page" }: Props) {
  const items = clientReviews;
  const headingId = variant === "home" ? "home-reviews-heading" : "reviews-heading";

  return (
    <section className={`review-stage review-stage--${variant}`} aria-labelledby={headingId}>
      <div className="review-stage__atmosphere" aria-hidden="true">
        <div className="review-stage__wash" />
        <div className="review-stage__orb review-stage__orb--a" />
        <div className="review-stage__orb review-stage__orb--b" />
        <div className="review-stage__grid" />
      </div>

      <Container className="relative z-[1]">
        <div className="review-stage__intro">
          <Reveal variant="blur">
            <p className="anim-eyebrow review-stage__eyebrow">Client reviews</p>
            <Link
              href="/reviews/"
              className="review-stage__score review-stage__score-link"
              aria-label={`${reviewAggregate.ratingValue} average from ${reviewAggregate.reviewCount} marketplace reviews`}
            >
              <span className="review-stage__score-value">{reviewAggregate.ratingValue.toFixed(1)}</span>
              <div>
                <StarRow rating={reviewAggregate.ratingValue} label={`${reviewAggregate.ratingValue} out of 5 average`} />
                <p className="review-stage__score-count">
                  {reviewAggregate.reviewCount} reviews · Fiverr {fiverrAggregate.ratingValue} ({fiverrAggregate.reviewCount}) · Freelancer{" "}
                  {freelancerAggregate.ratingValue.toFixed(1)} ({freelancerAggregate.reviewCount})
                </p>
              </div>
            </Link>
            {variant === "home" ? (
              <p className="review-stage__score-plain">
                {reviewAggregate.ratingValue.toFixed(1)} average from {reviewAggregate.reviewCount} marketplace reviews
              </p>
            ) : null}
            <h2 id={headingId} className="anim-title review-stage__title font-display text-[1.85rem] font-bold leading-tight md:text-4xl">
              {variant === "home" ? "What clients wrote after delivery" : "Marketplace reviews for QNVO work"}
            </h2>
            <p className="anim-copy review-stage__lede">
              Quotes come from Fiverr and Freelancer marketplace projects delivered by QNVO Technologies. Wording is shown as written —
              including Portuguese and German reviews. They are not a guarantee of future outcomes, rankings or timelines.
            </p>
          </Reveal>
        </div>

        <Reveal variant="scale">
          <ReviewSlider items={items} />
        </Reveal>

        {variant === "home" ? (
          <Reveal className="anim-cta review-stage__cta">
            <TextLink href="/reviews/" arrow>
              Read all {clientReviews.length} client reviews
            </TextLink>
          </Reveal>
        ) : (
          <Reveal className="review-stage__cta-row">
            <Link href={contactHref({ topic: "reviews" })} className="btn btn-blue">
              Discuss a project
            </Link>
            <TextLink href="/case-studies/" arrow>
              Browse published work
            </TextLink>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
