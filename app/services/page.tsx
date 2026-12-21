import Link from "next/link";
import { Cta } from "@/components/Cta";
import { InnerPage } from "@/components/InnerPage";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { ServicesFilmSection } from "@/components/ServicesFilmSection";
import { serviceGroups, servicesForGroup } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { getServices } from "@/lib/sanity";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { contactHref } from "@/lib/contact-links";

export const metadata = pageMetadata({
  title: "AI, Web, SEO & Software Services Catalog | QNVO Technologies",
  description:
    "24 service areas — AI agent development, AI security agents, web development, technical SEO, ecommerce, Shopify, WordPress, cloud, cybersecurity and more.",
  path: "/services/",
});

export default async function ServicesPage() {
  const catalog = await getServices();
  const groups = serviceGroups
    .map((group) => ({
      id: group.id,
      title: group.title,
      shortTitle: group.shortTitle,
      blurb: group.blurb,
      tone: group.tone,
      items: servicesForGroup(group, catalog),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <InnerPage
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services/" },
      ]}
      eyebrow="Services"
      title="AI, web, SEO and software services"
      lede={
        <>
          Twenty-four practice areas across AI, web, commerce, platforms, cloud, security and growth. Each page states who
          it suits, what a typical scope can include, and how to start a conversation — never a quote or a guaranteed
          ranking. Finance and operations workflows are covered under{" "}
          <Link
            href="/services/erp-solutions/"
            className="font-semibold text-amber underline decoration-amber/70 underline-offset-[0.18em]"
          >
            Custom ERP development services
          </Link>
          ; multi-tenant product work is covered under{" "}
          <Link
            href="/services/saas-development/"
            className="font-semibold text-amber underline decoration-amber/70 underline-offset-[0.18em]"
          >
            SaaS development
          </Link>
          . Starter prices for published tiers are on the{" "}
          <Link
            href="/pricing/"
            className="font-semibold text-amber underline decoration-amber/70 underline-offset-[0.18em]"
          >
            pricing page
          </Link>
          .
        </>
      }
      extraGraph={[
        {
          "@type": "CollectionPage",
          name: "Technology Services for Growing Businesses",
          url: absoluteUrl("/services/"),
          description:
            "Browse QNVO Technologies service areas across AI, software, web, commerce, cloud, security and digital growth.",
          isPartOf: { "@id": `${siteUrl}/#website` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: catalog.map((service, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: service.title,
              url: absoluteUrl(`/services/${service.slug}/`),
            })),
          },
        },
      ]}
    >
      <ServicesFilmSection headingId="services-page-film-heading" />
      <ServicesCatalog groups={groups} total={catalog.length} />
      <Cta contactHref={contactHref({ topic: "services" })} />
    </InnerPage>
  );
}
