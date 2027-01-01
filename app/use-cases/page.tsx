import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { StructuredData } from "@/components/JsonLd";
import { UseCasePicture } from "@/components/UseCasePicture";
import { UseCasesMotion } from "@/components/UseCasesMotion";
import { Container } from "@/components/ui";
import {
  aiUseCaseBadge,
  aiUseCaseCaption,
  aiUseCaseNote,
  aiUseCases,
} from "@/content/ai-use-cases";
import { breadcrumbNode, pageMetadata, webPageNode } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import "./use-cases.css";

const title = "AI Use Cases — Client Projects Delivered Under QNVO Team Leadership | QNVO Technologies";
const description =
  "AI solutions delivered under QNVO Technologies' team leadership: customer support agents, workflow automation, document processing, recruitment screening and more. Client details confidential.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/use-cases/",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Use Cases", path: "/use-cases/" },
];

const requiredUseCaseIds = [
  "customer-support",
  "workflow-automation",
  "invoice-processing",
  "recruitment-screening",
  "seo-content",
  "product-recommendation",
  "matrimonial-matchmaking",
  "social-media-automation",
];
if (aiUseCases.length !== 8) {
  throw new Error(`use-cases data must contain 8 entries, found ${aiUseCases.length}`);
}
for (const id of requiredUseCaseIds) {
  if (!aiUseCases.some((item) => item.id === id)) {
    throw new Error(`use-cases data is missing #${id}`);
  }
}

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
    itemListElement: aiUseCases.map((useCase, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: useCase.title,
        description: `${useCase.problem} Delivered under QNVO Technologies' team leadership; client details confidential.`,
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
                AI solutions QNVO Technologies designs and delivers under its team leadership — from customer support
                agents and workflow automation to document processing and recruitment screening. Each use case below shows
                the problem it addresses, how the solution works, and what it helps with.
              </p>
              <p className="uc-note" role="note" data-uc-hero-motion>
                {aiUseCaseNote}
              </p>
              <div className="uc-hero-actions" data-uc-hero-motion>
                <Link href="/free-website-audit/" className="btn btn-white" data-cta="usecases_free_audit">
                  Get a Free Website Audit
                </Link>
                <Link href="/book-consultation/" className="btn btn-ghost" data-cta="usecases_book">
                  Book a Consultation
                </Link>
              </div>
            </div>
          </Container>
        </section>

        <nav className="uc-jump" aria-label="Use cases on this page">
          <Container>
            <ol className="uc-jump-list">
              {aiUseCases.map((useCase, index) => (
                <li key={useCase.id}>
                  <a href={`#${useCase.id}`} data-uc-jump={useCase.id}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {useCase.navLabel}
                  </a>
                </li>
              ))}
            </ol>
          </Container>
        </nav>

        {aiUseCases.map((useCase, index) => {
          const imageReady =
            useCase.imageHold !== "spelling" && existsSync(path.join(process.cwd(), useCase.imageFile));
          return (
            <section
              key={useCase.id}
              id={useCase.id}
              className={`uc-case uc-case--${useCase.layout} uc-case--${useCase.accent}${useCase.privacy ? " uc-case--privacy" : ""}`}
              aria-labelledby={`${useCase.id}-heading`}
            >
              <Container>
                <div className="uc-case-block" data-uc-reveal>
                  <header className="uc-case-head">
                    <p className="uc-case-index">{String(index + 1).padStart(2, "0")}</p>
                    <div>
                      <p className="uc-badge">{aiUseCaseBadge}</p>
                      <h2 id={`${useCase.id}-heading`}>{useCase.title}</h2>
                    </div>
                  </header>
                  <div className="uc-case-grid">
                    <div className="uc-case-copy">
                    <h3>The problem</h3>
                    <p>{useCase.problem}</p>
                    <h3>How it works</h3>
                    <ul className="uc-list">
                      {useCase.howItWorks.map((item) => (
                        <li key={item} className={useCase.privacy && item.startsWith("Privacy") ? "uc-privacy" : undefined}>
                          <span className="uc-icon" aria-hidden="true">
                            <CheckIcon />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <h3>What it helps with</h3>
                    <ul className="uc-list">
                      {useCase.helpsWith.map((item) => (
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
                  {imageReady ? (
                    <figure className="uc-figure">
                      <div className="uc-frame" data-uc-tilt data-uc-parallax>
                        <UseCasePicture
                          base={useCase.imageBase}
                          alt={useCase.alt}
                          width={useCase.width}
                          height={useCase.height}
                          widths={useCase.widths}
                          sizes="(max-width: 767px) 92vw, (max-width: 1100px) 86vw, 640px"
                          priority={index === 0}
                        />
                      </div>
                      <figcaption>{aiUseCaseCaption}</figcaption>
                    </figure>
                  ) : null}
                  </div>
                </div>
              </Container>
            </section>
          );
        })}

        <section className="uc-process" aria-labelledby="how-we-deliver-heading">
          <Container>
            <div data-uc-reveal>
              <p className="uc-kicker uc-kicker-dark">How we deliver</p>
              <h2 id="how-we-deliver-heading">Discovery, prototype, build, and support</h2>
              <p className="uc-process-copy">
                Every engagement starts with a short discovery to understand your process, followed by a working prototype
                so you can see the solution before committing to a full build. Our team leadership oversees architecture,
                delivery and quality review end-to-end; we then build, integrate, and support the solution in production.
              </p>
              <p className="uc-process-copy">
                Every build is led end-to-end by QNVO&apos;s team leadership — architecture, delivery and quality review.
              </p>
              <ol className="uc-steps">
                <li>
                  <h3>Discovery</h3>
                  <p>We review the process, the documents involved, and where a person still needs to approve an action.</p>
                </li>
                <li>
                  <h3>Prototype</h3>
                  <p>A working prototype shows the flow before a full build is agreed.</p>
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
                <Link href="/free-website-audit/" className="btn btn-white" data-cta="usecases_close_audit">
                  Get a Free Audit
                </Link>
                <Link href="/contact/" className="btn btn-ghost" data-cta="usecases_contact">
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
