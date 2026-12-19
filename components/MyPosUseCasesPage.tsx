import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Cta } from "@/components/Cta";
import { FaqList } from "@/components/FaqList";
import { FaqStructuredData, StructuredData } from "@/components/JsonLd";
import { Reveal } from "@/components/Motion";
import { PictureFill } from "@/components/OptimizedImage";
import { Container } from "@/components/ui";
import {
  myPosUseCaseFaqs,
  myPosUseCasePath,
  myPosUseCaseSeo,
  myPosUseCases,
} from "@/content/my-pos-use-cases";
import { productBySlug } from "@/content/products";
import { contactHref } from "@/lib/contact-links";
import { breadcrumbNode, softwareApplicationNode, webPageNode } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function MyPosUseCasesPage() {
  const product = productBySlug("my-pos");
  if (!product) return null;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products/" },
    { name: product.shortName, path: "/products/my-pos/" },
    { name: "Use cases", path: myPosUseCasePath },
  ];

  return (
    <div className="mpu-page">
      <StructuredData
        data={[
          breadcrumbNode(crumbs),
          webPageNode({
            name: myPosUseCaseSeo.title.replace(/\s*\|\s*QNVO\s*$/i, "").trim(),
            description: myPosUseCaseSeo.description,
            path: myPosUseCasePath,
          }),
          softwareApplicationNode({
            name: product.name,
            description: product.description,
            path: "/products/my-pos/",
            applicationUrl: product.appUrl ?? absoluteUrl("/contact/"),
            featureList: product.modules,
            image: absoluteUrl(`${product.heroImage}.jpg`),
          }),
        ]}
      />
      <FaqStructuredData items={myPosUseCaseFaqs} />

      <section className="mpu-hero">
        <div className="mpu-hero-aurora" aria-hidden="true" />
        <div className="mpu-hero-grid" aria-hidden="true" />
        <div className="mpu-hero-noise" aria-hidden="true" />
        <div className="mpu-hero-barcode" aria-hidden="true" />
        <Container className="mpu-hero-inner">
          <Breadcrumbs items={crumbs} onDark />
          <div className="mpu-hero-layout">
            <div>
              <p className="mpu-kicker">QNVO My POS · retail and warehouse-style operations</p>
              <h1>{myPosUseCaseSeo.h1}</h1>
              <p className="mpu-lede">
                Four operating patterns that map to published My POS modules: a shop counter, a stock-led warehouse,
                quotation-led wholesale selling, and a multi-user team with controlled access. Credentials are issued by
                QNVO Technologies. Visiting this page does not create an account.
              </p>
              <div className="mpu-hero-cta">
                <Link href={contactHref({ product: "my-pos" })} className="btn btn-blue">
                  Request an access conversation
                  <ArrowIcon />
                </Link>
                <a href={product.appUrl} className="btn btn-white" rel="noopener noreferrer" target="_blank">
                  Sign in with issued credentials
                  <ArrowIcon />
                </a>
              </div>
              <p className="mpu-hero-note">
                Live product:{" "}
                <a href={product.appUrl} rel="noopener noreferrer" target="_blank">
                  my-pos.qnvotech.com
                </a>
                . Fees, hosting and rollout stay in a written agreement. Worldwide delivery.
              </p>
              <nav className="mpu-jump" aria-label="Use cases on this page">
                {myPosUseCases.map((item) => (
                  <a key={item.id} href={`#${item.id}`}>
                    {item.kicker}
                  </a>
                ))}
              </nav>
            </div>
            <figure className="mpu-hero-media">
              <PictureFill
                base={product.heroImage}
                alt={product.heroAlt}
                sizes="(max-width: 1023px) 100vw, 42vw"
                width={1200}
                height={675}
                priority
              />
              <figcaption>Product photography for context — not a screenshot of customer data.</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {myPosUseCases.map((useCase, index) => (
        <section
          key={useCase.id}
          id={useCase.id}
          className={`mpu-case${index % 2 === 1 ? " mpu-case-alt" : ""}`}
          aria-labelledby={`${useCase.id}-heading`}
        >
          <Container>
            <Reveal>
              <p className="mpu-section-kicker">{useCase.kicker}</p>
              <h2 id={`${useCase.id}-heading`}>{useCase.title}</h2>
              <p className="mpu-who">
                <strong>Who it is for. </strong>
                {useCase.who}
              </p>
            </Reveal>

            <div className="mpu-case-grid">
              <Reveal className="mpu-case-media-wrap">
                <figure className="mpu-case-media">
                  <PictureFill
                    base={useCase.image}
                    alt={useCase.imageAlt}
                    sizes="(max-width: 1023px) 100vw, 38vw"
                    width={1200}
                    height={675}
                  />
                  <figcaption>Product photography for context — not a screenshot of customer data.</figcaption>
                </figure>
              </Reveal>

              <div>
                <h3 className="mpu-subhead">Daily workflow</h3>
                <ol className="mpu-steps">
                  {useCase.steps.map((step, stepIndex) => (
                    <li key={step.title} className="mpu-step" style={{ ["--mpu-i" as string]: stepIndex }}>
                      <span className="mpu-step-index">{String(stepIndex + 1).padStart(2, "0")}</span>
                      <div>
                        <h4>{step.title}</h4>
                        <p>{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mpu-bento">
              <Reveal>
                <article className="mpu-glass">
                  <h3>Modules that help</h3>
                  <ul className="mpu-modules">
                    {useCase.modules.map((module) => (
                      <li key={module}>{module}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
              <Reveal>
                <article className="mpu-glass mpu-glass-limit">
                  <h3>Honest limits</h3>
                  <p>{useCase.limits}</p>
                </article>
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <section className="mpu-case mpu-case-navy" aria-labelledby="mpu-access-heading">
        <Container>
          <Reveal>
            <p className="mpu-section-kicker mpu-kicker-on-dark">Access</p>
            <h2 id="mpu-access-heading">Start with a conversation, then issued credentials</h2>
            <p className="mpu-copy-on-dark">
              Ask QNVO Technologies about access for your counters, warehouses and users. The live application at{" "}
              <a href={product.appUrl} rel="noopener noreferrer" target="_blank">
                my-pos.qnvotech.com
              </a>{" "}
              is the sign-in for credentials already issued. This marketing site does not sell a license, publish a price,
              or create an account.
            </p>
          </Reveal>
          <div className="mpu-related">
            <Link href="/products/my-pos/" className="mpu-related-card">
              <span>Product details</span>
              <strong>My POS modules and FAQs</strong>
            </Link>
            <Link href="/products/" className="mpu-related-card">
              <span>Catalog</span>
              <strong>All QNVO products</strong>
            </Link>
            <Link href="/services/enterprise-software-development/" className="mpu-related-card">
              <span>Service</span>
              <strong>Enterprise software development</strong>
            </Link>
            <Link href="/services/erp-solutions/" className="mpu-related-card">
              <span>Service</span>
              <strong>Custom ERP development</strong>
            </Link>
            <Link href="/contact/" className="mpu-related-card">
              <span>Contact</span>
              <strong>Write to QNVO Technologies</strong>
            </Link>
          </div>
        </Container>
      </section>

      <section className="mpu-case" aria-labelledby="mpu-faq-heading">
        <Container>
          <Reveal>
            <p className="mpu-section-kicker">FAQ</p>
            <h2 id="mpu-faq-heading">Access, roles, quotations and what this page omits</h2>
          </Reveal>
          <div className="mpu-faq">
            <FaqList items={myPosUseCaseFaqs} />
          </div>
        </Container>
      </section>

      <Cta
        title="Talk through a My POS access conversation"
        body="Tell us about the counters, warehouses and users you need to support. A message starts a conversation — it is not a license quote, and visiting this page does not create an account."
        contactHref={contactHref({ product: "my-pos" })}
      />
    </div>
  );
}
