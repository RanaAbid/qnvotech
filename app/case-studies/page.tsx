import { Cta } from "@/components/Cta";
import { CaseStudiesHub } from "@/components/CaseStudiesHub";
import { InnerPage } from "@/components/InnerPage";
import { caseStudies, caseStudyFaqs, useCasesByCategory } from "@/lib/data";
import { faqNode, pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { useCases } from "@/content/use-cases";
import { contactHref } from "@/lib/contact-links";

const title = "Case Studies and Use Cases";
const description =
  "QNVO Technologies work: BMS and CSM platform studies plus use cases across web, software, cloud, backup and support. No invented metrics.";

export const metadata = pageMetadata({
  title: "Case Studies and Use Cases | QNVO Technologies",
  description,
  path: "/case-studies/",
});

export default function CaseStudiesPage() {
  const groupedUseCases = useCasesByCategory();

  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Case studies", path: "/case-studies/" },
      ]}
      eyebrow="Work"
      title={title}
      lede="QNVO Technologies presents two enterprise platforms in depth — BMS and CSM — then a set of illustrative use cases: common challenge shapes and approaches mapped to our service areas. None of these entries are named client wins. Measured results are published only with permission."
      extraGraph={[
        {
          "@type": "CollectionPage",
          name: title,
          url: absoluteUrl("/case-studies/"),
          description,
          isPartOf: { "@id": `${siteUrl}/#website` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: [
              ...caseStudies.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: `${item.code}: ${item.title}`,
                url: absoluteUrl(`/case-studies/#${item.id}`),
              })),
              ...useCases.map((item, index) => ({
                "@type": "ListItem",
                position: caseStudies.length + index + 1,
                name: item.title,
                url: absoluteUrl(`/case-studies/#${item.id}`),
              })),
            ],
          },
        },
        faqNode(caseStudyFaqs),
      ]}
    >
      <CaseStudiesHub
        studies={caseStudies}
        groups={groupedUseCases}
        faqs={caseStudyFaqs}
        useCaseCount={useCases.length}
      />
      <Cta
        title="Tell us about your workflow."
        body="Describe the users, the data and the systems involved. A message starts a conversation. It is not a quote or a contract."
        contactHref={contactHref({ topic: "case-studies" })}
      />
    </InnerPage>
  );
}
