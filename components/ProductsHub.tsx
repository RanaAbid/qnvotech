"use client";

import Link from "next/link";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { PictureFill } from "@/components/OptimizedImage";
import { Reveal } from "@/components/Motion";
import { Container, TextLink } from "@/components/ui";
import type { Product } from "@/content/products";
import { contactHref } from "@/lib/contact-links";

const toneByIndex = [1, 2, 3, 4, 5, 1, 2, 3] as const;

function useTilt<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  function onMove(event: ReactPointerEvent<T>) {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    node.style.setProperty("--tilt-x", `${((0.5 - y) * 6).toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${((x - 0.5) * 7).toFixed(2)}deg`);
    node.style.setProperty("--glow-x", `${(x * 100).toFixed(1)}%`);
    node.style.setProperty("--glow-y", `${(y * 100).toFixed(1)}%`);
    node.style.setProperty("--shine", `${(x * 100).toFixed(1)}%`);
  }

  function onLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--glow-x", "50%");
    node.style.setProperty("--glow-y", "35%");
    node.style.setProperty("--shine", "40%");
  }

  return { ref, onMove, onLeave };
}

function statusTone(status: Product["status"]) {
  switch (status) {
    case "live":
      return "live";
    case "private-beta":
      return "beta";
    case "live-demo":
      return "demo";
    case "mobile":
      return "mobile";
    default:
      return "live";
  }
}

function ProductFeature({ product, index }: { product: Product; index: number }) {
  const tilt = useTilt<HTMLElement>();
  const tone = toneByIndex[index % toneByIndex.length];
  const flip = index % 2 === 1;
  const modules = product.modules.slice(0, 5);

  return (
    <Reveal variant={flip ? "right" : "left"}>
      <article
        ref={tilt.ref}
        className={`products-feature products-feature--t${tone}${flip ? " products-feature--flip" : ""}`}
        onPointerMove={tilt.onMove}
        onPointerLeave={tilt.onLeave}
      >
        <span className="products-feature__glow" aria-hidden="true" />
        <span className="products-feature__sheen" aria-hidden="true" />

        <div className="products-feature__stage">
          <PictureFill
            base={product.heroImage}
            alt={product.heroAlt}
            sizes="(max-width: 900px) 100vw, 48vw"
            width={1200}
            height={750}
          />
          <span className="products-feature__veil" aria-hidden="true" />
          <span className="products-feature__scan" aria-hidden="true" />
          <p className="products-feature__watermark" aria-hidden="true">
            {product.shortName}
          </p>
          <span className={`products-feature__status products-feature__status--${statusTone(product.status)}`}>
            {product.statusLabel}
          </span>
        </div>

        <div className="products-feature__panel">
          <div className="products-feature__meta">
            <span className="products-feature__index">{String(index + 1).padStart(2, "0")}</span>
            <p className="eyebrow">Product</p>
          </div>
          <h2 className="products-feature__title">{product.name}</h2>
          <p className="products-feature__tagline">{product.tagline}</p>
          <p className="products-feature__copy">{product.description}</p>

          {modules.length > 0 ? (
            <ul className="products-feature__modules" aria-label={`${product.shortName} modules`}>
              {modules.map((module) => (
                <li key={module}>{module}</li>
              ))}
              {product.modules.length > modules.length ? (
                <li className="products-feature__modules-more">+{product.modules.length - modules.length} more</li>
              ) : null}
            </ul>
          ) : null}

          <div className="products-feature__actions">
            <Link href={`/products/${product.slug}/`} className="btn btn-blue">
              View {product.name} details
            </Link>
            {product.appUrl ? (
              <a href={product.appUrl} className="btn btn-outline" rel="noopener noreferrer" target="_blank">
                {product.appCta}
              </a>
            ) : (
              <Link href={contactHref({ product: product.slug })} className="btn btn-outline">
                {product.appCta}
              </Link>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProductsHub({ products }: { products: Product[] }) {
  const liveCount = products.filter((item) => item.status === "live" || item.status === "live-demo").length;

  return (
    <section className="products-hub" aria-labelledby="products-catalog-heading">
      <div className="products-hub__atmosphere" aria-hidden="true">
        <span className="products-hub__orb products-hub__orb--a" />
        <span className="products-hub__orb products-hub__orb--b" />
        <span className="products-hub__orb products-hub__orb--c" />
        <span className="products-hub__pattern" />
        <span className="products-hub__beam" />
      </div>

      <Container className="relative z-10">
        <Reveal>
          <div className="products-hub__intro">
            <div className="products-hub__intro-copy">
              <p className="eyebrow">Catalog</p>
              <h2 id="products-catalog-heading" className="products-hub__heading">
                Products you can open and operate
              </h2>
              <p className="products-hub__lede">
                These pages are for product discovery and agentic browsing: clear modules, honest non-claims, and links to
                the live application when one exists.
              </p>
              <p className="products-hub__services">
                <TextLink href="/services/" arrow>
                  Looking for custom project services instead?
                </TextLink>
              </p>
              <p className="products-hub__services">
                <TextLink href="/products/my-pos/use-cases/" arrow>
                  My POS use cases for retail, warehouse and wholesale work
                </TextLink>
              </p>
            </div>

            <div className="products-hub__stats" aria-label="Product catalog summary">
              <p>
                <span>{String(products.length).padStart(2, "0")}</span>
                Products
              </p>
              <p>
                <span>{String(liveCount).padStart(2, "0")}</span>
                Live / demo
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="products-hub__cinema" aria-hidden="true">
            <div className="products-hub__cinema-frame">
              <PictureFill
                base="/images/product-generic-suite"
                alt="QNVO product suite covering retail, messaging, agents, support and voice"
                aria-hidden="true"
                sizes="(max-width: 900px) 100vw, 1100px"
                width={1600}
                height={900}
              />
              <span className="products-hub__cinema-veil" />
              <span className="products-hub__cinema-scan" />
              <div className="products-hub__cinema-caption">
                <p className="products-hub__cinema-kicker">QNVO suite</p>
                <p className="products-hub__cinema-title">Retail · Messaging · Agents · Support · Voice</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="products-hub__catalog">
          {products.map((product, index) => (
            <ProductFeature key={product.slug} product={product} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
