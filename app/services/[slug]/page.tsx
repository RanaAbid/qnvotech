import { notFound } from "next/navigation";
import { AiSecurityAgentsDetail } from "@/components/AiSecurityAgentsDetail";
import { ServiceDetail } from "@/components/ServiceDetail";
import { insightsForService } from "@/content/insights";
import { services, relatedServices } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { getService, getServices } from "@/lib/sanity";
import "@/app/ai-security-agents.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seoTitle,
    description: service.metaDescription ?? service.description,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();
  const catalog = await getServices();
  const related = relatedServices(service, catalog);
  const relatedInsights = insightsForService(service.slug);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: service.title, path: `/services/${service.slug}/` },
  ];

  if (service.slug === "ai-security-agents") {
    return <AiSecurityAgentsDetail service={service} related={related} crumbs={crumbs} />;
  }

  return (
    <ServiceDetail
      service={service}
      catalog={catalog}
      related={related}
      relatedInsights={relatedInsights}
      crumbs={crumbs}
    />
  );
}
