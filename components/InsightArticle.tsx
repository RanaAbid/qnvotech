import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Motion";
import { Container, InsightProse, TextLink } from "@/components/ui";
import {
  formatInsightDate,
  insightReadingMinutes,
  publishedInsights,
  type Insight,
  type InsightSection,
} from "@/content/insights";
import { contactHref } from "@/lib/contact-links";
import { insightHeadingId } from "@/lib/insight-toc";
import { companyName } from "@/lib/site";

function SectionBody({ section }: { section: InsightSection }) {
  return (
    <>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="ia-p">
          <InsightProse text={paragraph} />
        </p>
      ))}
      {section.bullets?.length ? (
        <ul className="ia-list">
          {section.bullets.map((item) => (
            <li key={item}>
              <InsightProse text={item} />
            </li>
          ))}
        </ul>
      ) : null}
      {section.numbered?.length ? (
        <ol className="ia-list ia-list-numbered">
          {section.numbered.map((item) => (
            <li key={item}>
              <InsightProse text={item} />
            </li>
          ))}
        </ol>
      ) : null}
      {section.table ? (
        <div className="ia-table-wrap">
          <table className="ia-table">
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
    </>
  );
}

export function InsightArticle({ article, crumbs }: { article: Insight; crumbs: Crumb[] }) {
  const minutes = insightReadingMinutes(article);
  const published = publishedInsights();
  const index = published.findIndex((item) => item.slug === article.slug);
  const newer = index > 0 ? published[index - 1] : undefined;
  const older = index >= 0 ? published[index + 1] : undefined;
  const related = published.filter((item) => item.slug !== article.slug).slice(0, 3);

  const hasIntro = Boolean(article.intro?.length);
  const toc = [
    ...(hasIntro ? [{ id: "overview", label: "Overview" }] : []),
    ...article.sections.map((section) => ({ id: insightHeadingId(section.heading), label: section.heading })),
    ...(article.faqs?.length ? [{ id: "insight-faq", label: "Frequently asked questions" }] : []),
    ...(article.outro ? [{ id: insightHeadingId(article.outro.heading), label: article.outro.heading }] : []),
  ];
  const faqIndex = (hasIntro ? 1 : 0) + article.sections.length + 1;
  const outroIndex = faqIndex + (article.faqs?.length ? 1 : 0);

  return (
    <div className="ia-page">
      <div className="ia-progress" aria-hidden="true">
        <span />
      </div>
      <header className="ia-hero">
        <div className="ia-hero-aurora" aria-hidden="true" />
        <div className="ia-hero-grid" aria-hidden="true" />
        <div className="ia-hero-noise" aria-hidden="true" />
        <Container className="ia-hero-inner">
          <Breadcrumbs items={crumbs} onDark />
          <p className="ia-kicker">
            Insight
            <span aria-hidden="true"> · </span>
            <Link href={`/services/${article.relatedServiceSlug}/`}>{article.relatedServiceLabel}</Link>
          </p>
          <h1>{article.title}</h1>
          <p className="ia-lede">{article.description}</p>
          <ul className="ia-meta">
            <li>
              <time dateTime={article.publishedAt}>{formatInsightDate(article.publishedAt)}</time>
            </li>
            {article.updatedAt && article.updatedAt !== article.publishedAt ? (
              <li>Updated {formatInsightDate(article.updatedAt)}</li>
            ) : null}
            <li>{minutes} min read</li>
            <li>By {companyName}</li>
          </ul>
        </Container>
      </header>

      <article id="insight-article" className="ia-article">
        <Container className="ia-shell">
          <aside className="ia-rail">
            <details className="ia-toc-mobile">
              <summary>On this page</summary>
              <nav aria-label="Article contents">
                <ol>
                  {toc.map((item, tocIndex) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} data-insight-toc>
                        <span>{String(tocIndex + 1).padStart(2, "0")}</span>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>
            <nav className="ia-toc" aria-label="Article contents">
              <p className="ia-rail-label">Contents</p>
              <ol>
                {toc.map((item, tocIndex) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} data-insight-toc>
                      <span>{String(tocIndex + 1).padStart(2, "0")}</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="ia-rail-card">
              <p className="ia-rail-label">Related service</p>
              <TextLink href={`/services/${article.relatedServiceSlug}/`} arrow>
                {article.relatedServiceLabel}
              </TextLink>
              <p className="ia-rail-label">Free check</p>
              <TextLink href="/free-website-audit/" arrow>
                Free website audit
              </TextLink>
            </div>
          </aside>

          <div className="ia-main">
            {article.intro?.length ? (
              <Reveal>
                <section id="overview" className="ia-section ia-overview">
                  <p className="ia-section-index">01</p>
                  <h2>Overview</h2>
                  {article.intro[0] ? (
                    <p className="ia-lead">
                      <InsightProse text={article.intro[0]} />
                    </p>
                  ) : null}
                  {article.introBullets?.length ? (
                    <ul className="ia-list">
                      {article.introBullets.map((item) => (
                        <li key={item}>
                          <InsightProse text={item} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {article.intro.slice(1).map((paragraph) => (
                    <p key={paragraph} className="ia-p">
                      <InsightProse text={paragraph} />
                    </p>
                  ))}
                </section>
              </Reveal>
            ) : null}

            {article.sections.map((section, sectionIndex) => (
              <Reveal key={section.heading}>
                <section id={insightHeadingId(section.heading)} className="ia-section">
                  <p className="ia-section-index">
                    {String(sectionIndex + 1 + (hasIntro ? 1 : 0)).padStart(2, "0")}
                  </p>
                  <h2>{section.heading}</h2>
                  <SectionBody section={section} />
                </section>
              </Reveal>
            ))}

            {article.faqs?.length ? (
              <Reveal>
                <section id="insight-faq" className="ia-section" aria-labelledby="insight-faq-heading">
                  <p className="ia-section-index">{String(faqIndex).padStart(2, "0")}</p>
                  <h2 id="insight-faq-heading">Frequently asked questions</h2>
                  <div className="ia-faq">
                    {article.faqs.map((item) => (
                      <details key={item.question} className="ia-faq-item">
                        <summary>{item.question}</summary>
                        <p>
                          <InsightProse text={item.answer} />
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              </Reveal>
            ) : null}

            {article.outro ? (
              <Reveal>
                <section id={insightHeadingId(article.outro.heading)} className="ia-section">
                  <p className="ia-section-index">{String(outroIndex).padStart(2, "0")}</p>
                  <h2>{article.outro.heading}</h2>
                  <SectionBody section={article.outro} />
                </section>
              </Reveal>
            ) : null}

            {article.leadCta ? (
              <Reveal>
                <aside className="ia-lead-cta">
                  <p>{article.leadCta.body}</p>
                  <Link href={article.leadCta.href} className="btn btn-blue">
                    {article.leadCta.label}
                  </Link>
                </aside>
              </Reveal>
            ) : null}

            <Reveal>
              <aside className="ia-note">
                <p>
                  This article is a planning guide — not a service package or quote. For who the work suits and how to
                  start a conversation, see the related service page:{" "}
                  <TextLink href={`/services/${article.relatedServiceSlug}/`}>{article.relatedServiceLabel}</TextLink>.
                </p>
              </aside>
            </Reveal>

            {(newer || older) && (
              <nav className="ia-pager" aria-label="More insights">
                {older ? (
                  <Link href={`/insights/${older.slug}/`} className="ia-pager-card">
                    <span>Previous article</span>
                    <strong>{older.title}</strong>
                  </Link>
                ) : (
                  <span />
                )}
                {newer ? (
                  <Link href={`/insights/${newer.slug}/`} className="ia-pager-card ia-pager-card-next">
                    <span>Next article</span>
                    <strong>{newer.title}</strong>
                  </Link>
                ) : null}
              </nav>
            )}

            {related.length ? (
              <section className="ia-more" aria-labelledby="ia-more-heading">
                <h2 id="ia-more-heading">Keep reading</h2>
                <div className="ia-more-grid">
                  {related.map((item) => (
                    <Link key={item.slug} href={`/insights/${item.slug}/`} className="ia-more-card">
                      <span>{insightReadingMinutes(item)} min read</span>
                      <strong>{item.title}</strong>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </Container>
      </article>

      <Cta
        title="Discuss this topic for your team"
        body="Describe the workflow and the systems involved. A message starts a conversation. It is not a quote or a contract."
        contactHref={contactHref({ service: article.relatedServiceSlug, topic: "insights" })}
      />
    </div>
  );
}
