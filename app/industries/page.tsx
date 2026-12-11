import Link from "next/link";
import { Cta } from "@/components/Cta";
import { InnerPage } from "@/components/InnerPage";
import { Container, TextLink } from "@/components/ui";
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
      <section className="bg-[#e8eef5] py-16 md:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((item) => (
              <article key={item.slug} className="soft-card flex h-full flex-col p-6 md:p-8">
                <h2 className="font-display text-xl font-semibold text-navy">
                  <Link href={`/industries/${item.slug}/`} className="hover:text-blue">
                    {item.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 leading-relaxed">{item.card}</p>
                <p className="mt-6">
                  <TextLink href={`/industries/${item.slug}/`} arrow>
                    Read industry details
                  </TextLink>
                </p>
              </article>
            ))}
          </div>
          <p className="mt-12 text-lg leading-relaxed">
            Do not see your sector listed? Describe the workflow on the{" "}
            <TextLink href={contactHref({ topic: "industries" })}>contact page</TextLink>. A message starts a conversation — it is not a quote.
          </p>
        </Container>
      </section>
      <Cta
        title="Tell us about your sector."
        body="Share the systems, constraints and what is not working today. QNVO Technologies will say whether it fits a service area on this site."
        contactHref={contactHref({ topic: "industries" })}
      />
    </InnerPage>
  );
}
