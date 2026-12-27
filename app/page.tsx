import Link from "next/link";
import dynamic from "next/dynamic";
import { headers } from "next/headers";
import { HeroPanel } from "@/components/HeroMotion";
import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Motion";
import { ServiceCard } from "@/components/ServiceCard";
import { Container, TextLink } from "@/components/ui";
import { FaqStructuredData, StructuredData } from "@/components/JsonLd";
import { industries } from "@/content/industries";
import { caseStudies, faqs, processSteps, services, servicesInOrder } from "@/lib/data";
import { LOGO_INTRO_STORAGE_KEY } from "@/lib/logo-intro";
import { breadcrumbNode, pageMetadata, webPageNode } from "@/lib/seo";
import { getServices } from "@/lib/sanity";

const LogoIntro = dynamic(() => import("@/components/LogoIntro").then((mod) => mod.LogoIntro));
const HomeMarquee = dynamic(() => import("@/components/HomeMarquee").then((mod) => mod.HomeMarquee), {
  loading: () => <div className="marquee" aria-hidden="true" />,
});
const ServicesFilmSection = dynamic(() =>
  import("@/components/ServicesFilmSection").then((mod) => mod.ServicesFilmSection),
  {
    loading: () => <section className="services-film" aria-hidden="true" />,
  },
);
const ProcessFilm = dynamic(() => import("@/components/ProcessFilm").then((mod) => mod.ProcessFilm), {
  loading: () => <section className="process-film" aria-hidden="true" />,
});
const IndustriesHome = dynamic(() => import("@/components/IndustriesHome").then((mod) => mod.IndustriesHome));
const HomeFaq = dynamic(() => import("@/components/HomeFaq").then((mod) => mod.HomeFaq));
const ReviewsShowcase = dynamic(() => import("@/components/ReviewsShowcase").then((mod) => mod.ReviewsShowcase));

const homeTitle = "Custom Software Development Company | QNVO Technologies";
const homeDescription =
  "Custom software development company for AI, web, ERP and SaaS. QNVO Technologies works worldwide, scopes in writing, and publishes starter prices.";

export const metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
});

export default async function HomePage() {
  const nonce = (await headers()).get("x-nonce") ?? "";
  const catalog = await getServices();
  const ordered = servicesInOrder(services);
  const loop = [...ordered, ...ordered];

  // First-visit cover hid the LCP hero. Keep `?intro=1` as a preview path only.
  const introBootScript = `(function(){try{var q=new URLSearchParams(location.search);if(q.get("intro")==="1"){sessionStorage.removeItem(${JSON.stringify(LOGO_INTRO_STORAGE_KEY)});document.documentElement.classList.add("qnvo-intro");return;}document.documentElement.classList.add("qnvo-intro-skip");}catch(e){document.documentElement.classList.add("qnvo-intro-skip");}})();`;

  return (
    <>
      {/* Browsers strip nonce from the DOM after CSP — suppress false hydration mismatch. */}
      <script
        {...(nonce ? { nonce } : {})}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: introBootScript }}
      />
      <div id="qnvo-intro-shell" className="qnvo-intro-shell" aria-hidden="true">
        <div className="qnvo-intro-shell__core">
          <p className="qnvo-intro-shell__tag">QNVO Technologies</p>
          <p className="qnvo-intro-shell__sub">Quality · Next-Gen · Vision · Operations</p>
        </div>
      </div>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href="/images/hero-systems-800.avif"
        imageSrcSet="/images/hero-systems-800.avif 800w, /images/hero-systems-1200.avif 1200w, /images/hero-systems.avif 1600w"
        imageSizes="(min-width: 1024px) 50vw, 100vw"
        fetchPriority="high"
      />
      <LogoIntro />
      <StructuredData
        data={[
          webPageNode({
            name: "Custom Software Development Company",
            description: homeDescription,
            path: "/",
          }),
          breadcrumbNode([{ name: "Home", path: "/" }]),
        ]}
      />
      <FaqStructuredData items={faqs.slice(0, 3)} />
      <section className="hero-shell">
        <HeroPanel />
      </section>

      <HomeMarquee items={loop.map((service) => service.title)} />

      <ServicesFilmSection />

      <section className="bg-[#e8eef5] py-16 md:py-24" aria-labelledby="about-heading">
        <Container className="grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal variant="left">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-navy px-7 py-10 text-white shadow-[0_24px_50px_rgba(2,40,95,0.18)] md:px-10 md:py-12">
              <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
              <span className="cta-orb cta-orb-a" aria-hidden="true" />
              <div className="relative">
                <p className="anim-eyebrow text-sm font-semibold uppercase tracking-[0.16em] text-amber">About QNVO</p>
                <h2 id="about-heading" className="anim-title mt-4 font-display text-[1.85rem] font-bold leading-tight text-white md:text-4xl">
                  Technology services for businesses that want a written scope
                </h2>
                <p className="anim-copy mt-5 text-lg leading-relaxed text-offwhite">
                  The work starts with the users, the data, and the systems you already run. Fees, timelines, and deliverables belong in an agreement, not in a slogan.
                </p>
              </div>
              <div className="anim-cta relative mt-8">
                <Link href="/about/" className="btn btn-blue">
                  Read about QNVO Technologies
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal variant="right">
            <ol className="stagger-host flex h-full flex-col gap-4">
              {processSteps.slice(0, 3).map((step, index) => (
                <li key={step.title} className="soft-card flex flex-1 items-start gap-4 p-5 md:p-6">
                  <p className="step-index shrink-0">0{index + 1}</p>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                    <p className="mt-1 leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <section className="bg-offwhite py-16 md:py-24" aria-labelledby="services-heading">
        <Container>
          <Reveal variant="rise">
            <p className="anim-eyebrow eyebrow">Our services</p>
            <h2 id="services-heading" className="anim-title mt-3 font-display text-[1.85rem] font-bold leading-tight md:text-4xl">
              AI services first, then web, software and operations
            </h2>
            <p className="anim-copy mt-4 text-lg">
              QNVO Technologies is a custom software development company for defined workflows, AI agents, websites and
              operations systems. Every page says who the service is for, what a typical scope can include, and what we do
              not promise. Start with{" "}
              <Link href="/services/enterprise-software-development/" className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                enterprise software development
              </Link>
              ,{" "}
              <Link href="/services/saas-development/" className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                SaaS product development
              </Link>
              ,{" "}
              <Link href="/services/erp-solutions/" className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                custom ERP
              </Link>
              , or{" "}
              <Link href="/services/ai-agent-development/" className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                AI agent development
              </Link>
              . Planning notes are in the{" "}
              <Link href="/insights/erp-cost/" className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                ERP cost guide
              </Link>{" "}
              and the{" "}
              <Link href="/insights/ai-agent-development-cost/" className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                AI agent pricing guide
              </Link>
              . If a site is already live, request a{" "}
              <Link href="/free-website-audit/" className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                free website audit
              </Link>
              . Shopify, WordPress, Wix and related areas stay in the same catalog.
            </p>
          </Reveal>
          <Reveal className="stagger-host mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4" variant="scale">
            {servicesInOrder(catalog)
              .filter((service) => service.slug.startsWith("ai-"))
              .map((service) => (
                <ServiceCard key={service.slug} service={service} featured />
              ))}
          </Reveal>
          <Reveal className="anim-cta mt-8">
            <TextLink href="/services/" arrow>
              Browse all {catalog.length} service areas
            </TextLink>
          </Reveal>
        </Container>
      </section>

      <ProcessFilm />

      <IndustriesHome
        items={industries.map((item) => ({
          slug: item.slug,
          title: item.title,
          card: item.card,
        }))}
      />

      <section className="bg-white py-16 md:py-20" aria-labelledby="work-heading">
        <Container>
          <Reveal variant="left">
            <p className="anim-eyebrow eyebrow">Published work</p>
            <h2 id="work-heading" className="anim-title mt-3 font-display text-[1.85rem] font-bold md:text-4xl">
              Platforms and illustrative use cases
            </h2>
            <p className="anim-copy mt-4 text-lg">
              BMS and CSM in depth, plus use-case patterns across web, software, cloud and support. Measured results are published only with permission.
            </p>
          </Reveal>
          <Reveal className="stagger-host mt-8 grid gap-6 lg:grid-cols-2" variant="right">
            {caseStudies.map((item) => (
              <article key={item.id} className="service-card soft-card relative overflow-hidden p-8">
                <p className="font-display text-sm font-bold tracking-[0.16em] text-blue">{item.code}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3">{item.summary}</p>
                <p className="mt-5">
                  <TextLink href={`/case-studies/#${item.id}`} arrow>
                    Read the {item.code} case study
                  </TextLink>
                </p>
              </article>
            ))}
          </Reveal>
          <Reveal className="anim-cta mt-8 flex flex-col gap-3 sm:flex-row sm:gap-6">
            <TextLink href="/case-studies/#use-cases-heading" arrow>
              Browse illustrative use cases
            </TextLink>
            <TextLink href="/use-cases/" arrow>
              See demo AI use cases
            </TextLink>
          </Reveal>
        </Container>
      </section>

      <ReviewsShowcase variant="home" />

      <HomeFaq />
      <Cta foundingNote />
    </>
  );
}
