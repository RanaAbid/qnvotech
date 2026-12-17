import Link from "next/link";
import { Cta } from "@/components/Cta";
import { InnerPage } from "@/components/InnerPage";
import { Reveal } from "@/components/Motion";
import { AbstractGraphic } from "@/components/Shapes";
import { Container, TextLink } from "@/components/ui";
import {
  formatInsightDate,
  insightReadingMinutes,
  publishedInsights,
  type Insight,
} from "@/content/insights";
import { pageMetadata } from "@/lib/seo";
import { companyName } from "@/lib/site";
import { contactHref } from "@/lib/contact-links";

const articles = publishedInsights();
const featured = articles[0];
const rest = articles.slice(1);

export const metadata = pageMetadata({
  title: "Insights on Software & AI Work | QNVO Technologies",
  description:
    "Original writing on AI agents, ERP, enterprise software and AI automation — published articles linked to the service pages.",
  path: "/insights/",
});

function MetaRow({ article }: { article: Insight }) {
  return (
    <div className="insights-meta">
      <time dateTime={article.publishedAt}>{formatInsightDate(article.publishedAt)}</time>
      <span aria-hidden="true">·</span>
      <span>{insightReadingMinutes(article)} min read</span>
      <span aria-hidden="true">·</span>
      <span>By {companyName}</span>
    </div>
  );
}

export default function InsightsPage() {
  if (!articles.length) {
    return (
      <InnerPage
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights/" },
        ]}
        title="Insights"
        lede="No articles are published yet. When writing is added, it will be original and linked to at least one service page."
      >
        <section className="bg-white py-16 md:py-20">
          <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,16rem)_1fr]">
            <AbstractGraphic className="graphic-frame h-auto w-full" />
            <div className="soft-card p-8">
              <h2 className="font-display text-[1.75rem] font-bold md:text-[2.25rem]">Coming when there is something to say</h2>
              <p className="mt-4 text-lg">
                This page is not filled with generated posts, sample headlines or borrowed statistics. An insight is
                added when QNVO Technologies has a finished article.
              </p>
              <p className="mt-8">
                <TextLink href="/services/" arrow>
                  Browse technology services
                </TextLink>
              </p>
            </div>
          </Container>
        </section>
        <Cta contactHref={contactHref({ topic: "insights" })} />
      </InnerPage>
    );
  }

  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Insights", path: "/insights/" },
      ]}
      eyebrow="Insights"
      title="Insights"
      lede="Original writing on the services QNVO Technologies discusses. Each article links to a related service page."
    >
      <section className="insights-hub" aria-labelledby="insights-hub-heading">
        <Container>
          <Reveal>
            <div className="insights-hub__intro">
              <div>
                <p className="eyebrow">Published writing</p>
                <h2 id="insights-hub-heading" className="insights-hub__heading">
                  Practical notes from the work we sell
                </h2>
                <p className="insights-hub__lede">
                  Cost guides, buying checklists and delivery context — linked to a service page, not filler posts.
                </p>
              </div>
              <div className="insights-hub__stats" aria-label="Publication summary">
                <p>
                  <span>{articles.length}</span>
                  Articles
                </p>
                <p>
                  <span>{new Set(articles.map((a) => a.relatedServiceSlug)).size}</span>
                  Service topics
                </p>
              </div>
            </div>
          </Reveal>

          {featured ? (
            <Reveal className="insights-feature-wrap">
              <article className="insights-feature">
                <div className="insights-feature__visual" aria-hidden="true">
                  <div className="insights-feature__orb insights-feature__orb--a" />
                  <div className="insights-feature__orb insights-feature__orb--b" />
                  <div className="insights-feature__grid" />
                  <p className="insights-feature__mark">Latest</p>
                  <p className="insights-feature__index">01</p>
                </div>
                <div className="insights-feature__body">
                  <MetaRow article={featured} />
                  <h3 className="insights-feature__title">
                    <Link href={`/insights/${featured.slug}/`}>{featured.title}</Link>
                  </h3>
                  <p className="insights-feature__summary">{featured.description}</p>
                  <div className="insights-feature__actions">
                    <TextLink href={`/services/${featured.relatedServiceSlug}/`} tone="on-dark">
                      Related: {featured.relatedServiceLabel}
                    </TextLink>
                    <TextLink href={`/insights/${featured.slug}/`} tone="on-dark" arrow>
                      Read article
                    </TextLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ) : null}

          {rest.length ? (
            <div className="insights-rail">
              <Reveal>
                <div className="insights-rail__head">
                  <p className="eyebrow">Archive</p>
                  <h3 className="insights-rail__title">More published articles</h3>
                </div>
              </Reveal>
              <ul className="insights-grid">
                {rest.map((article, index) => (
                  <li key={article.slug}>
                    <Reveal variant={index % 2 === 0 ? "rise" : "scale"}>
                      <article className="insights-card">
                        <div className="insights-card__top">
                          <span className="insights-card__num" aria-hidden="true">
                            {String(index + 2).padStart(2, "0")}
                          </span>
                          <MetaRow article={article} />
                        </div>
                        <h3 className="insights-card__title">
                          <Link href={`/insights/${article.slug}/`}>{article.title}</Link>
                        </h3>
                        <p className="insights-card__summary">{article.description}</p>
                        <div className="insights-card__foot">
                          <TextLink href={`/services/${article.relatedServiceSlug}/`}>
                            Related: {article.relatedServiceLabel}
                          </TextLink>
                          <TextLink href={`/insights/${article.slug}/`} arrow>
                            Read article
                          </TextLink>
                        </div>
                        <span className="insights-card__accent" aria-hidden="true" />
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </section>
      <Cta contactHref={contactHref({ topic: "insights" })} />
    </InnerPage>
  );
}
