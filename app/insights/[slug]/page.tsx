import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { InnerPage } from "@/components/InnerPage";
import { StructuredData } from "@/components/JsonLd";
import { Container, InsightProse, TextLink } from "@/components/ui";
import {
  formatInsightDate,
  getInsight,
  insightReadingMinutes,
  insights,
} from "@/content/insights";
import { articleNode, faqNode, pageMetadata } from "@/lib/seo";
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
  const modified = article.updatedAt ?? article.publishedAt;
  return pageMetadata({
    title: article.seoTitle,
    description: article.description,
    path: `/insights/${article.slug}/`,
    index: !article.draft,
    type: "article",
    publishedTime: `${article.publishedAt}T00:00:00.000Z`,
    modifiedTime: `${modified}T00:00:00.000Z`,
  });
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();
  const minutes = insightReadingMinutes(article);
  const schema = [
    articleNode(article),
    ...(article.faqs?.length
      ? [
          faqNode(
            article.faqs.map((item) => ({
              question: item.question,
              answer: item.answer,
            })),
          ),
        ]
      : []),
  ];

  return (
    <>
      {/* Standalone Article JSON-LD (package §4e) — separate from BreadcrumbList in InnerPage. */}
      {!article.draft ? <StructuredData data={schema} /> : null}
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
              {article.updatedAt && article.updatedAt !== article.publishedAt ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Updated {formatInsightDate(article.updatedAt)}</span>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>By {companyName}</span>
            </p>

            <div className="insight-body mt-10">
              {article.intro?.length ? (
                <div className="insight-intro">
                  {article.intro[0] ? (
                    <p className="mt-4 text-lg leading-relaxed">
                      <InsightProse text={article.intro[0]} />
                    </p>
                  ) : null}
                  {article.introBullets?.length ? (
                    <ul className="insight-list">
                      {article.introBullets.map((item) => (
                        <li key={item}>
                          <InsightProse text={item} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {article.intro.slice(1).map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                      <InsightProse text={paragraph} />
                    </p>
                  ))}
                </div>
              ) : null}

              {article.sections.map((section) => (
                <section key={section.heading} className="insight-section">
                  <h2 className="font-display text-[1.75rem] font-bold text-navy md:text-[2rem]">{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                      <InsightProse text={paragraph} />
                    </p>
                  ))}
                  {section.bullets?.length ? (
                    <ul className="insight-list">
                      {section.bullets.map((item) => (
                        <li key={item}>
                          <InsightProse text={item} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.numbered?.length ? (
                    <ol className="insight-list insight-list--numbered">
                      {section.numbered.map((item) => (
                        <li key={item}>
                          <InsightProse text={item} />
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  {section.table ? (
                    <div className="insight-table-wrap">
                      <table className="insight-table">
                        <thead>
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} scope="col">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row.join("|")}>
                              {row.map((cell) => (
                                <td key={cell}>
                                  <InsightProse text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </section>
              ))}

              {article.faqs?.length ? (
                <section className="insight-section" aria-labelledby="insight-faq-heading">
                  <h2 id="insight-faq-heading" className="font-display text-[1.75rem] font-bold text-navy md:text-[2rem]">
                    Frequently asked questions
                  </h2>
                  <div className="insight-faq">
                    {article.faqs.map((item) => (
                      <div key={item.question} className="insight-faq__item">
                        <h3 className="insight-faq__q">{item.question}</h3>
                        <p className="insight-faq__a">
                          <InsightProse text={item.answer} />
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {article.outro ? (
                <section className="insight-section">
                  <h2 className="font-display text-[1.75rem] font-bold text-navy md:text-[2rem]">{article.outro.heading}</h2>
                  {article.outro.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-lg leading-relaxed">
                      <InsightProse text={paragraph} />
                    </p>
                  ))}
                </section>
              ) : null}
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
