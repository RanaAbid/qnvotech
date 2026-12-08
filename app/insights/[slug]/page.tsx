import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { InnerPage } from "@/components/InnerPage";
import { StructuredData } from "@/components/JsonLd";
import { Container, LinkedProse, TextLink } from "@/components/ui";
import {
  formatInsightDate,
  getInsight,
  insightReadingMinutes,
  insights,
} from "@/content/insights";
import { articleNode, pageMetadata } from "@/lib/seo";
import { companyName } from "@/lib/site";
import { contactHref } from "@/lib/contact-links";

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.seoTitle,
    description: article.description,
    path: `/insights/${article.slug}/`,
    index: !article.draft,
    type: "article",
    publishedTime: `${article.publishedAt}T00:00:00.000Z`,
    modifiedTime: `${article.publishedAt}T00:00:00.000Z`,
  });
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();
  const minutes = insightReadingMinutes(article);

  return (
    <>
      {/* Standalone Article JSON-LD (package §4e) — separate from BreadcrumbList in InnerPage. */}
      {!article.draft ? <StructuredData data={[articleNode(article)]} /> : null}
      <InnerPage
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights/" },
          { name: article.title, path: `/insights/${article.slug}/` },
        ]}
        eyebrow="Insight"
        title={article.title}
        lede={article.description}
      >
        <article className="bg-white py-16 md:py-20">
          <Container>
            <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold uppercase tracking-[0.12em] text-slate">
              <span>{formatInsightDate(article.publishedAt)}</span>
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>By {companyName}</span>
            </p>
            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-[1.75rem] font-bold text-navy md:text-[2rem]">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                      <LinkedProse text={paragraph} />
                    </p>
                  ))}
                </section>
              ))}
            </div>
            <p className="mt-12 rounded-2xl bg-offwhite p-6 text-lg leading-relaxed">
              This article is a planning guide — not a service package or quote. For who the work suits and how to start
              a conversation, see the related service page:{" "}
              <TextLink href={`/services/${article.relatedServiceSlug}/`}>{article.relatedServiceLabel}</TextLink>
              .
            </p>
          </Container>
        </article>
        <Cta
          title="Discuss this topic for your team"
          body="Describe the workflow and the systems involved. A message starts a conversation. It is not a quote or a contract."
          contactHref={contactHref({ service: article.relatedServiceSlug, topic: "insights" })}
        />
      </InnerPage>
    </>
  );
}
