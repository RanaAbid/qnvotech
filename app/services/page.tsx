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
  title: "Custom Software Development Company Services | QNVO Technologies",
  description:
    "Custom software development company services from QNVO: AI agents, ERP, SaaS, web, technical SEO and 24 practice areas. Scoped in writing, worldwide.",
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
      title="Custom software development company services"
      lede={
        <>
          QNVO Technologies is a custom software development company with twenty-four practice areas across AI, web,
          commerce, platforms, cloud, security and growth. Each page states who it suits, what a typical scope can
          include, and how to start a conversation — never a quote or a guaranteed ranking. Custom workflows start with{" "}
          <Link
            href="/services/enterprise-software-development/"
            className="font-semibold text-amber underline decoration-amber/70 underline-offset-[0.18em]"
          >
            enterprise software development
          </Link>
          . Finance and operations workflows are covered under{" "}
          <Link
            href="/services/erp-solutions/"
            className="font-semibold text-amber underline decoration-amber/70 underline-offset-[0.18em]"
          >
            ERP system development cost and custom ERP
          </Link>
          ; multi-tenant product work is covered under{" "}
          <Link
            href="/services/saas-development/"
            className="font-semibold text-amber underline decoration-amber/70 underline-offset-[0.18em]"
          >
            SaaS product development
          </Link>
          . A public site can start with a{" "}
          <Link
            href="/free-website-audit/"
            className="font-semibold text-amber underline decoration-amber/70 underline-offset-[0.18em]"
          >
            free website audit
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
          name: "Custom Software Development Company Services",
          url: absoluteUrl("/services/"),
          description:
            "Browse QNVO Technologies custom software development company services across AI, software, web, commerce, cloud, security and digital growth.",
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
