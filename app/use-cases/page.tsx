import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { StructuredData } from "@/components/JsonLd";
import { UseCasePicture } from "@/components/UseCasePicture";
import { UseCasesMotion } from "@/components/UseCasesMotion";
import { Container } from "@/components/ui";
import {
  demoUseCaseBadge,
  demoUseCaseCaption,
  demoUseCases,
} from "@/content/demo-use-cases";
import { breadcrumbNode, pageMetadata, webPageNode } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import "./use-cases.css";

const title = "AI Use Cases — Example AI Solutions | QNVO Technologies";
const description =
  "Explore demo AI use cases from QNVO Technologies: AI customer support agents, business workflow automation, and invoice & document processing. Example solutions, clearly labelled.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/use-cases/",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Use Cases", path: "/use-cases/" },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M5 12.5 9.2 17 19 7" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.2 6.2l2.4 2.4M15.4 15.4l2.4 2.4M17.8 6.2l-2.4 2.4M8.6 15.4l-2.4 2.4" />
    </svg>
  );
}

export default function UseCasesPage() {
  const itemList = {
    "@type": "ItemList",
    name: "AI Use Cases",
    itemListElement: demoUseCases.map((useCase, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: useCase.title,
        description: `${demoUseCaseBadge}. ${useCase.problem}`,
        url: absoluteUrl(`/use-cases/#${useCase.id}`),
      },
    })),
  };

  return (
    <UseCasesMotion>
      <StructuredData
        data={[
          breadcrumbNode(crumbs),
          webPageNode({
            name: "AI Use Cases",
            description,
            path: "/use-cases/",
            type: "CollectionPage",
          }),
          itemList,
        ]}
      />
      <div className="uc-page">
        <section className="uc-hero" aria-labelledby="use-cases-heading">
          <div className="uc-hero-glow" aria-hidden="true" />
          <Container className="uc-hero-inner">
            <Breadcrumbs items={crumbs} onDark />
            <div className="uc-hero-copy">
              <p className="uc-kicker" data-uc-hero-motion>
                QNVO Technologies
              </p>
              <h1 id="use-cases-heading">AI Use Cases</h1>
              <p className="uc-lede">
                Explore example AI solutions QNVO Technologies can design and build for your business — from customer
                support agents to workflow automation and document processing. Each use case below shows the problem it
                addresses, how an example solution could work, and the potential benefits.
              </p>
              <p className="uc-note" role="note" data-uc-hero-motion>
                These are demo use cases — example AI solutions that illustrate what we can build. They are not client
                case studies, and no client results are claimed.
              </p>
              <div className="uc-hero-actions" data-uc-hero-motion>
                <Link href="/free-website-audit/" className="btn btn-white">
                  Get a Free Website Audit
                </Link>
                <Link href="/book-consultation/" className="btn btn-ghost">
                  Book a Consultation
                </Link>
              </div>
            </div>
            <ul className="uc-hero-chips" data-uc-hero-motion>
              {demoUseCases.map((useCase) => (
                <li key={useCase.id}>
                  <a href={`#${useCase.id}`}>{useCase.title}</a>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <nav className="uc-jump" aria-label="Use cases on this page">
          <Container>
            <ol className="uc-jump-list">
              {demoUseCases.map((useCase, index) => (
                <li key={useCase.id}>
                  <a href={`#${useCase.id}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {useCase.title}
                  </a>
                </li>
              ))}
            </ol>
          </Container>
        </nav>

        {demoUseCases.map((useCase) => (
          <section
            key={useCase.id}
            id={useCase.id}
            className={`uc-case uc-case--${useCase.layout} uc-case--${useCase.accent}`}
            aria-labelledby={`${useCase.id}-heading`}
          >
            <Container>
              <div className="uc-case-grid" data-uc-reveal>
                <div className="uc-case-copy">
                  <p className="uc-badge">{demoUseCaseBadge}</p>
                  <h2 id={`${useCase.id}-heading`}>{useCase.title}</h2>
                  <h3>The problem</h3>
                  <p>{useCase.problem}</p>
                  <h3>Example solution</h3>
                  <ul className="uc-list">
                    {useCase.solution.map((item) => (
                      <li key={item}>
                        <span className="uc-icon" aria-hidden="true">
                          <CheckIcon />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <h3>Potential benefits</h3>
                  <ul className="uc-list">
                    {useCase.benefits.map((item) => (
                      <li key={item}>
                        <span className="uc-icon" aria-hidden="true">
                          <SparkIcon />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <h3>Technologies</h3>
                  <ul className="uc-chips">
                    {useCase.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <div className="uc-case-links">
                    <Link href={useCase.serviceHref} className="uc-text-link">
                      {useCase.serviceLabel}
                    </Link>
                    <Link href="/free-website-audit/" className="uc-text-link">
                      Get a free audit
                    </Link>
                  </div>
                </div>
                {existsSync(path.join(process.cwd(), useCase.imageFile)) ? (
                  <figure className="uc-figure">
                    <div className="uc-frame" data-uc-tilt data-uc-parallax>
                      <UseCasePicture
                        base={useCase.imageBase}
                        alt={useCase.alt}
                        width={useCase.width}
                        height={useCase.height}
                        widths={useCase.widths}
                        sizes="(max-width: 767px) 92vw, (max-width: 1100px) 86vw, 640px"
                      />
                    </div>
                    <figcaption>{demoUseCaseCaption}</figcaption>
                  </figure>
                ) : null}
              </div>
            </Container>
          </section>
        ))}

        <section className="uc-process" aria-labelledby="how-it-works-heading">
          <Container>
            <div data-uc-reveal>
              <p className="uc-kicker uc-kicker-dark">How it works</p>
              <h2 id="how-it-works-heading">From discovery to a supported solution</h2>
              <p className="uc-process-copy">
                Every engagement starts with a short discovery to understand your process, followed by a working demo or
                prototype so you can see the solution before committing to a full build. We then build, integrate, and
                support the solution in production.
              </p>
              <ol className="uc-steps">
                <li>
                  <h3>Discovery</h3>
                  <p>We review the process, the documents involved, and where a person still needs to approve an action.</p>
                </li>
                <li>
                  <h3>Prototype or demo</h3>
                  <p>A working example shows the flow before a full build is agreed.</p>
                </li>
                <li>
                  <h3>Build</h3>
                  <p>The agreed solution is built and integrated with the systems named in the written scope.</p>
                </li>
                <li>
                  <h3>Operate and support</h3>
                  <p>After handover, support continues only where the agreement says it should.</p>
                </li>
              </ol>
            </div>
          </Container>
        </section>

        <section className="uc-close" aria-labelledby="use-cases-cta-heading">
          <Container>
            <div className="uc-close-card" data-uc-reveal>
              <h2 id="use-cases-cta-heading">Have a process you want to automate?</h2>
              <p>
                Start with a free website and automation audit. We will review your current setup and suggest where an AI
                solution could help — no obligation.
              </p>
              <div className="uc-hero-actions">
                <Link href="/free-website-audit/" className="btn btn-white">
                  Get a Free Audit
                </Link>
                <Link href="/contact/" className="btn btn-ghost">
                  Contact Us
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </UseCasesMotion>
  );
}
