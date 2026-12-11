import Link from "next/link";
import { Cta } from "@/components/Cta";
import { IndustriesCatalog } from "@/components/IndustriesCatalog";
import { InnerPage } from "@/components/InnerPage";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { contactHref } from "@/lib/contact-links";

const title = "Industry Software, AI and Digital Services";
const description =
  "Banking, retail, healthcare, public sector, SaaS and more — sector pages that explain constraints and related services, without invented clients.";

export const metadata = pageMetadata({
  title: "Industry AI, Web & Software Services | QNVO Technologies",
  description,
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Industries", path: "/industries/" },
      ]}
      eyebrow="Industries"
      title={title}
      lede={
        <>
          Every sector brings different constraints: compliance language, change windows, peak traffic or public
          accessibility. These pages describe how QNVO Technologies service areas can apply — not a claim that we publish
          client lists or guaranteed outcomes for each industry. When operations need a shared system of record, see our
          notes on{" "}
          <Link
            href="/insights/custom-erp-software-development/"
            className="font-semibold text-amber underline decoration-amber/70 underline-offset-[0.18em]"
          >
            custom ERP software
          </Link>
          .
        </>
      }
      extraGraph={[
        {
          "@type": "CollectionPage",
          name: title,
          url: absoluteUrl("/industries/"),
          description,
          isPartOf: { "@id": `${siteUrl}/#website` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: industries.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.title,
              url: absoluteUrl(`/industries/${item.slug}/`),
            })),
          },
        },
      ]}
    >
      <IndustriesCatalog
        items={industries.map((item) => ({
          slug: item.slug,
          title: item.title,
          card: item.card,
        }))}
      />
      <Cta
        title="Tell us about your sector."
        body="Share the systems, constraints and what is not working today. QNVO Technologies will say whether it fits a service area on this site."
        contactHref={contactHref({ topic: "industries" })}
      />
    </InnerPage>
  );
}
