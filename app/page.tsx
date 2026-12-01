import { HomeCta } from "@/components/home/HomeCta";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeHub } from "@/components/home/HomeHub";
import { HomeIndustries } from "@/components/home/HomeIndustries";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeScope } from "@/components/home/HomeScope";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeWork } from "@/components/home/HomeWork";
import { industries } from "@/content/industries";
import { caseStudies, faqs, services } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AI, Web Development & Technical SEO Company | QNVO Technologies",
  description:
    "QNVO Technologies is an AI, web development and technical SEO company for businesses. Discuss AI agents, ecommerce, cloud, cybersecurity and written-scope delivery.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="home-page">
      <HomeHero />
      <HomeScope />
      <HomeServices catalog={services} />
      <HomeHub />
      <HomeProcess />
      <HomeIndustries
        items={industries.map((item) => ({
          slug: item.slug,
          title: item.title,
          card: item.card,
        }))}
      />
      <HomeWork items={caseStudies} />
      <HomeFaq items={faqs.slice(0, 3)} />
      <HomeCta />
    </div>
  );
}
