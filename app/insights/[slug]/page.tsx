import { notFound } from "next/navigation";
import { InsightArticle } from "@/components/InsightArticle";
import { StructuredData } from "@/components/JsonLd";
import { getInsight, insights } from "@/content/insights";
import { articleNode, breadcrumbNode, faqNode, pageMetadata } from "@/lib/seo";
import "@/app/insights-article.css";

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

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights/" },
    { name: article.title, path: `/insights/${article.slug}/` },
  ];

  const schema = [
    breadcrumbNode(crumbs),
    ...(!article.draft
      ? [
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
        ]
      : []),
  ];

  return (
    <>
      <StructuredData data={schema} />
      <InsightArticle article={article} crumbs={crumbs} />
    </>
  );
}
