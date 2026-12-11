"use client";

import Link from "next/link";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { Reveal } from "@/components/Motion";
import { Container, TextLink } from "@/components/ui";
import { contactHref } from "@/lib/contact-links";

export type IndustryCatalogItem = {
  slug: string;
  title: string;
  card: string;
};

const iconPaths: Record<string, React.ReactNode> = {
  "banking-fintech": (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M3 10h18M7 14h2M11 14h6" />
    </>
  ),
  "ecommerce-retail": (
    <>
      <path d="M6 7h15l-1.5 8.5H8L6 7z" />
      <path d="M6 7 5 4H2" />
      <circle cx="9.5" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </>
  ),
  "travel-hospitality": (
    <>
      <path d="M3 17h18" />
      <path d="M6 17V9l6-4 6 4v8" />
      <path d="M10 17v-4h4v4" />
    </>
  ),
  "healthcare-pharmaceuticals": (
    <>
      <path d="M9 3h6v5h5v6h-5v5H9v-5H4V8h5V3z" />
    </>
  ),
  "medical-devices-diagnostics": (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <path d="m6.5 6.5 2.5 2.5M15 15l2.5 2.5M17.5 6.5 15 9M9 15l-2.5 2.5" />
    </>
  ),
  "energy-oil-gas": (
    <>
      <path d="M12 3v10" />
      <path d="m8 9 4 4 4-4" />
      <path d="M5 19h14" />
      <path d="M8 15c0 2 1.8 4 4 4s4-2 4-4" />
    </>
  ),
  telecoms: (
    <>
      <path d="M5 19h14" />
      <path d="M8 19V9l4-5 4 5v10" />
      <path d="M10 12h4M10 15h4" />
    </>
  ),
  "manufacturing-industrial": (
    <>
      <path d="M4 20h16V10l-4 2V8l-4 2V6L4 9v11z" />
      <path d="M8 20v-4h3v4M13 20v-3h3v3" />
    </>
  ),
  "logistics-supply-chain": (
    <>
      <path d="M3 16h11V8H3v8z" />
      <path d="M14 12h4l3 3v1h-7v-4z" />
      <circle cx="6.5" cy="17.5" r="1.5" />
      <circle cx="16.5" cy="17.5" r="1.5" />
    </>
  ),
  "education-elearning": (
    <>
      <path d="M3 9.5 12 5l9 4.5-9 4.5L3 9.5z" />
      <path d="M7 12v4.5c0 .8 2.2 2.5 5 2.5s5-1.7 5-2.5V12" />
      <path d="M21 10v6" />
    </>
  ),
  "government-public-sector": (
    <>
      <path d="M4 20h16M6 20V10l6-5 6 5v10" />
      <path d="M9 20v-5h6v5M8 10h8" />
    </>
  ),
  "gaming-entertainment": (
    <>
      <rect x="3" y="7" width="18" height="11" rx="3" />
      <path d="M8 12.5h3M9.5 11v3" />
      <circle cx="15" cy="12" r="1" />
      <circle cx="17.5" cy="14" r="1" />
    </>
  ),
  "saas-technology": (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 15V9h3a2 2 0 0 1 0 4H7M14 9h3v6" />
    </>
  ),
};

function IndustryIcon({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[slug] ?? (
        <>
          <circle cx="12" cy="12" r="7.5" />
          <path d="M12 8.5v7M8.5 12h7" />
        </>
      )}
    </svg>
  );
}

function IndustryCard({ item, index }: { item: IndustryCatalogItem; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const tone = (index % 6) + 1;

  function onMove(event: ReactPointerEvent<HTMLAnchorElement>) {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotY = (x - 0.5) * 10;
    const rotX = (0.5 - y) * 10;
    node.style.setProperty("--tilt-x", `${rotX.toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${rotY.toFixed(2)}deg`);
    node.style.setProperty("--glow-x", `${(x * 100).toFixed(1)}%`);
    node.style.setProperty("--glow-y", `${(y * 100).toFixed(1)}%`);
  }

  function onLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--glow-x", "50%");
    node.style.setProperty("--glow-y", "40%");
  }

  return (
    <Reveal variant={index % 2 === 0 ? "rise" : "scale"}>
      <Link
        ref={ref}
        href={`/industries/${item.slug}/`}
        className={`industries-card industries-card--t${tone}`}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <span className="industries-card__glow" aria-hidden="true" />
        <span className="industries-card__sheen" aria-hidden="true" />
        <span className="industries-card__mesh" aria-hidden="true" />
        <span className="industries-card__index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="industries-card__icon">
          <IndustryIcon slug={item.slug} />
        </span>
        <h2 className="industries-card__title">{item.title}</h2>
        <p className="industries-card__body">{item.card}</p>
        <span className="industries-card__cta">
          Read industry details
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </Link>
    </Reveal>
  );
}

export function IndustriesCatalog({ items }: { items: IndustryCatalogItem[] }) {
  return (
    <section className="industries-hub" aria-labelledby="industries-hub-heading">
      <div className="industries-hub__atmosphere" aria-hidden="true">
        <span className="industries-hub__orb industries-hub__orb--a" />
        <span className="industries-hub__orb industries-hub__orb--b" />
        <span className="industries-hub__orb industries-hub__orb--c" />
        <span className="industries-hub__pattern" />
      </div>

      <Container className="relative z-10">
        <Reveal>
          <div className="industries-hub__intro">
            <div>
              <p className="eyebrow">Sector map</p>
              <h2 id="industries-hub-heading" className="industries-hub__heading">
                Pick the constraints that shape your build
              </h2>
              <p className="industries-hub__lede">
                Each page covers realities, challenges and related services — without inventing client logos or guaranteed outcomes.
              </p>
            </div>
            <div className="industries-hub__stats" aria-label="Sector count">
              <p>
                <span>{String(items.length).padStart(2, "0")}</span>
                Sectors
              </p>
              <p>
                <span>01</span>
                Scope first
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="industries-hub__rail-wrap">
          <div className="industries-hub__rail" aria-hidden="true">
            <div className="industries-hub__rail-track">
              {[...items, ...items].map((item, index) => (
                <span key={`${item.slug}-${index}`} className="industries-hub__chip">
                  {item.title}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="industries-hub__cards">
          {items.map((item, index) => (
            <IndustryCard key={item.slug} item={item} index={index} />
          ))}
        </div>

        <Reveal>
          <p className="industries-hub__foot">
            Do not see your sector listed? Describe the workflow on the{" "}
            <TextLink href={contactHref({ topic: "industries" })}>contact page</TextLink>. A message starts a
            conversation — it is not a quote.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
