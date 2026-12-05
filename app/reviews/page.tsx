import { Cta } from "@/components/Cta";
import { InnerPage } from "@/components/InnerPage";
import { ReviewsShowcase } from "@/components/ReviewsShowcase";
import { clientReviews, reviewAggregate } from "@/content/reviews";
import { organizationReviewsNode, pageMetadata, webPageNode } from "@/lib/seo";
import { contactHref } from "@/lib/contact-links";

const title = "Client Reviews | QNVO Technologies";
const description =
  "Client reviews for QNVO Technologies from Fiverr and Freelancer marketplace projects — quotes shown as written. Not a guarantee of future outcomes.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/reviews/",
});

export default function ReviewsPage() {
  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Reviews", path: "/reviews/" },
      ]}
      eyebrow="Social proof"
      title="Client reviews"
      lede="Fiverr and Freelancer marketplace reviews for work delivered by QNVO Technologies. Quotes match the owner-provided platform export word-for-word. They are not invented testimonials and they do not promise future results."
      extraGraph={[
        webPageNode({
          name: "Client reviews",
          description,
          path: "/reviews/",
          type: "CollectionPage",
        }),
        organizationReviewsNode({
          ratingValue: reviewAggregate.ratingValue,
          reviewCount: reviewAggregate.reviewCount,
          bestRating: reviewAggregate.bestRating,
          worstRating: reviewAggregate.worstRating,
          reviews: clientReviews.map((review) => ({
            authorName: review.authorName,
            authorCountry: review.authorCountry,
            rating: review.rating,
            body: review.body,
            projectTitle: review.projectTitle ?? `Review by ${review.authorName}`,
            datePublished: review.datePublished,
          })),
        }),
      ]}
    >
      <ReviewsShowcase variant="page" />
      <Cta contactHref={contactHref({ topic: "reviews" })} />
    </InnerPage>
  );
}
