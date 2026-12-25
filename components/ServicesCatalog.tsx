"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Motion";
import { Container, TextLink } from "@/components/ui";
import { contactHref } from "@/lib/contact-links";
import type { Service, ServiceGroup } from "@/lib/data";

type CatalogGroup = {
  id: string;
  title: string;
  shortTitle: string;
  blurb: string;
  tone: ServiceGroup["tone"];
  items: Service[];
};

function gridModifier(count: number): string {
  if (count <= 1) return "svc-grid-1";
  if (count === 2) return "svc-grid-2";
  if (count === 3) return "svc-grid-3";
  if (count === 4) return "svc-grid-4";
  if (count === 7) return "svc-grid-7";
  if (count % 3 === 1) return "svc-grid-fill-last";
  if (count % 3 === 2) return "svc-grid-pair-last";
  return "svc-grid-even";
}

function CatalogCard({
  service,
  index,
  featured = false,
}: {
  service: Service;
  index: number;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/services/${service.slug}/`}
      className={featured ? "svc-tile svc-tile--featured group" : "svc-tile group"}
    >
      <span className="svc-tile__accent" aria-hidden="true" />
      <span className="svc-tile__top">
        <span className="svc-tile__icon" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={service.icon}
            alt={service.title}
            width={28}
            height={28}
            decoding="async"
            loading="lazy"
            aria-hidden="true"
          />
        </span>
        <span className="svc-tile__index">{String(index + 1).padStart(2, "0")}</span>
      </span>
      <h3 className="svc-tile__title">{service.title}</h3>
      <p className="svc-tile__copy">{service.card}</p>
      <span className="svc-tile__cta">
        Explore service
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.25">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

export function ServicesCatalog({ groups, total }: { groups: CatalogGroup[]; total: number }) {
  const [active, setActive] = useState(groups[0]?.id ?? "");
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const apply = () => {
      document.documentElement.style.setProperty("--svc-rail-offset", `${rail.offsetHeight}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(rail);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--svc-rail-offset");
    };
  }, []);

  useEffect(() => {
    const nodes = groups
      .map((group) => document.getElementById(`svc-group-${group.id}`))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id.replace("svc-group-", ""));
        }
      },
      { rootMargin: "-22% 0px -52% 0px", threshold: [0.12, 0.3, 0.55] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [groups]);

  return (
    <div className="svc-catalog">
      <section className="svc-catalog-intro" aria-labelledby="svc-catalog-intro-title">
        <Container>
          <Reveal>
            <div className="svc-catalog-intro__grid">
              <p className="svc-catalog-intro__eyebrow">Service catalog</p>
              <h2 id="svc-catalog-intro-title" className="svc-catalog-intro__title">
                {total} defined service areas — scoped in writing, never sold as guarantees
              </h2>
              <p className="svc-catalog-intro__lede">
                Jump a practice area below, then open any service for who it suits, what a typical engagement can include, and how to start a conversation. Rankings, lead volume and timelines stay out of the marketing copy.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <div ref={railRef} className="svc-rail-wrap">
        <Container>
          <nav className="svc-rail" aria-label="Service groups">
            <div className="svc-rail__meta">
              <span className="svc-rail__spectrum" aria-hidden="true" />
              <p className="svc-rail__total">
                <strong>{String(total).padStart(2, "0")}</strong>
                <span>practice areas</span>
              </p>
            </div>
            <div className="svc-rail__track" role="list">
              {groups.map((group, index) => (
                <a
                  key={group.id}
                  role="listitem"
                  href={`#svc-group-${group.id}`}
                  className={active === group.id ? "svc-rail__stop is-active" : "svc-rail__stop"}
                  onClick={() => setActive(group.id)}
                  aria-current={active === group.id ? "true" : undefined}
                >
                  <span className="svc-rail__stop-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="svc-rail__stop-body">
                    <span className="svc-rail__stop-label">{group.shortTitle}</span>
                    <span className="svc-rail__stop-count">{group.items.length}</span>
                  </span>
                </a>
              ))}
            </div>
          </nav>
        </Container>
      </div>

      {groups.map((group, groupIndex) => {
        const featured = group.tone === "navy" || group.tone === "deep";
        return (
          <section
            key={group.id}
            id={`svc-group-${group.id}`}
            className={`svc-group${featured ? " svc-group--featured" : groupIndex % 2 === 0 ? " svc-group--mist" : " svc-group--plain"}`}
            aria-labelledby={`svc-group-title-${group.id}`}
          >
            <div className="svc-group__wash" aria-hidden="true" />
            <Container className="relative z-10">
              <Reveal variant={groupIndex % 2 === 0 ? "left" : "right"}>
                <header className="svc-group__head">
                  <span className="svc-group__watermark" aria-hidden="true">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                  <div className="svc-group__copy">
                    <p className="svc-group__kicker">Practice {String(groupIndex + 1).padStart(2, "0")}</p>
                    <h2 id={`svc-group-title-${group.id}`} className="svc-group__title">
                      {group.title}
                    </h2>
                    <p className="svc-group__blurb">{group.blurb}</p>
                  </div>
                </header>
              </Reveal>

              <Reveal className={`svc-grid stagger-host ${gridModifier(group.items.length)}`} variant="scale">
                {group.items.map((service, index) => (
                  <CatalogCard
                    key={service.slug}
                    service={service}
                    index={index}
                    featured={featured && index === 0}
                  />
                ))}
              </Reveal>
            </Container>
          </section>
        );
      })}

      <section className="svc-catalog-footer">
        <Container>
          <Reveal>
            <div className="svc-catalog-footer__panel">
              <p className="svc-catalog-footer__title">Prefer examples over catalogues?</p>
              <p className="svc-catalog-footer__copy">
                Every service page states who it is for, what a typical scope can include, and what QNVO Technologies does not promise.
              </p>
              <div className="svc-catalog-footer__links">
                <TextLink href="/case-studies/" arrow>
                  Browse platforms and use cases
                </TextLink>
                <TextLink href="/industries/" arrow>
                  Explore industries
                </TextLink>
                <TextLink href={contactHref({ topic: "services" })} arrow>
                  Discuss a project
                </TextLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
