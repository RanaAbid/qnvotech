"use client";

import Link from "next/link";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Motion";
import { Container, TextLink } from "@/components/ui";
import { contactHref } from "@/lib/contact-links";
import type { CaseStudy, Faq } from "@/lib/data";
import type { UseCase } from "@/content/use-cases";

type UseCaseGroup = {
  category: string;
  items: UseCase[];
};

const categoryTone: Record<string, number> = {
  "Web and commerce": 1,
  "Software platforms": 2,
  "Cloud and DevOps": 3,
  "Backup and recovery": 4,
  "Security and support": 5,
};

const categoryIcon: Record<string, React.ReactNode> = {
  "Web and commerce": (
    <>
      <path d="M6 7h15l-1.5 8.5H8L6 7z" />
      <path d="M6 7 5 4H2" />
      <circle cx="9.5" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </>
  ),
  "Software platforms": (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 15V9h3a2 2 0 0 1 0 4H7M14 9h3v6" />
    </>
  ),
  "Cloud and DevOps": (
    <>
      <path d="M7 17h11a4 4 0 0 0 .4-8 6 6 0 0 0-11.5-1.5A4.5 4.5 0 0 0 7 17z" />
    </>
  ),
  "Backup and recovery": (
    <>
      <path d="M12 4v10" />
      <path d="m8 10 4 4 4-4" />
      <path d="M5 18h14" />
      <path d="M8 18c0 1.7 1.8 3 4 3s4-1.3 4-3" />
    </>
  ),
  "Security and support": (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3z" />
      <path d="m9.5 12 1.8 1.8 3.7-3.8" />
    </>
  ),
};

function CategoryIcon({ category }: { category: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {categoryIcon[category] ?? (
        <>
          <circle cx="12" cy="12" r="7.5" />
          <path d="M12 8.5v7M8.5 12h7" />
        </>
      )}
    </svg>
  );
}

function useTilt<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  function onMove(event: ReactPointerEvent<T>) {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    node.style.setProperty("--tilt-x", `${((0.5 - y) * 8).toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${((x - 0.5) * 8).toFixed(2)}deg`);
    node.style.setProperty("--glow-x", `${(x * 100).toFixed(1)}%`);
    node.style.setProperty("--glow-y", `${(y * 100).toFixed(1)}%`);
  }

  function onLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
    node.style.setProperty("--glow-x", "50%");
    node.style.setProperty("--glow-y", "35%");
  }

  return { ref, onMove, onLeave };
}

function PlatformStudy({ item, index }: { item: CaseStudy; index: number }) {
  const tilt = useTilt<HTMLElement>();
  const tone = index === 0 ? "navy" : "cyan";

  return (
    <Reveal variant={index === 0 ? "left" : "right"}>
      <article
        id={item.id}
        ref={tilt.ref}
        className={`work-platform work-platform--${tone} scroll-mt-36`}
        onPointerMove={tilt.onMove}
        onPointerLeave={tilt.onLeave}
      >
        <div className="work-platform__banner">
          <span className="work-platform__orb work-platform__orb--a" aria-hidden="true" />
          <span className="work-platform__orb work-platform__orb--b" aria-hidden="true" />
          <span className="work-platform__mesh" aria-hidden="true" />
          <p className="work-platform__kicker">Platform case study</p>
          <p className="work-platform__code">{item.code}</p>
          <h3 className="work-platform__title">{item.title}</h3>
          <p className="work-platform__summary">{item.summary}</p>
        </div>

        <div className="work-platform__body">
          <h4 className="work-platform__h">What it is</h4>
          <p className="work-platform__copy">{item.what}</p>

          <h4 className="work-platform__h">The engineering involved</h4>
          <ul className="work-platform__points">
            {item.engineering.map((point) => (
              <li key={point.label}>
                <span className="work-platform__check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M5 12.5 9.2 17 19 7" />
                  </svg>
                </span>
                <span>
                  <strong>{point.label}.</strong> {point.body}
                </span>
              </li>
            ))}
          </ul>

          <h4 className="work-platform__h">Services this maps to</h4>
          <ul className="work-platform__services">
            {item.services.map((service) => (
              <li key={service.href}>
                <TextLink href={service.href}>{service.label}</TextLink>
              </li>
            ))}
          </ul>

          <p className="work-platform__note">{item.notClaimed}</p>
          <p className="work-platform__cta">
            <Link href={contactHref({ topic: "case-studies" })} className="btn btn-blue">
              Tell us about your platform
            </Link>
          </p>
        </div>
      </article>
    </Reveal>
  );
}

function UseCaseCard({ item, index }: { item: UseCase; index: number }) {
  const tilt = useTilt<HTMLElement>();
  const tone = categoryTone[item.category] ?? ((index % 5) + 1);

  return (
    <Reveal variant={index % 2 === 0 ? "rise" : "scale"}>
      <article
        id={item.id}
        ref={tilt.ref}
        className={`work-usecase work-usecase--t${tone} scroll-mt-36`}
        onPointerMove={tilt.onMove}
        onPointerLeave={tilt.onLeave}
      >
        <span className="work-usecase__glow" aria-hidden="true" />
        <span className="work-usecase__sheen" aria-hidden="true" />
        <span className="work-usecase__index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="work-usecase__icon">
          <CategoryIcon category={item.category} />
        </span>
        <h4 className="work-usecase__title">{item.title}</h4>
        <p className="work-usecase__label">Challenge</p>
        <p className="work-usecase__copy">{item.challenge}</p>
        <p className="work-usecase__label">Approach</p>
        <p className="work-usecase__copy">{item.approach}</p>
        <ul className="work-usecase__services">
          {item.services.map((service) => (
            <li key={service.href}>
              <TextLink href={service.href}>{service.label}</TextLink>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

export function CaseStudiesHub({
  studies,
  groups,
  faqs,
  useCaseCount,
}: {
  studies: CaseStudy[];
  groups: UseCaseGroup[];
  faqs: Faq[];
  useCaseCount: number;
}) {
  return (
    <>
      <section className="work-hub" aria-labelledby="platform-studies-heading">
        <div className="work-hub__atmosphere" aria-hidden="true">
          <span className="work-hub__orb work-hub__orb--a" />
          <span className="work-hub__orb work-hub__orb--b" />
          <span className="work-hub__orb work-hub__orb--c" />
          <span className="work-hub__pattern" />
        </div>

        <Container className="relative z-10">
          <Reveal>
            <div className="work-hub__intro">
              <div>
                <p className="eyebrow">Platform studies</p>
                <h2 id="platform-studies-heading" className="work-hub__heading">
                  Deep looks at two enterprise platforms
                </h2>
                <p className="work-hub__lede">
                  The engineering that kind of work involves — without inventing client logos or outcome metrics.
                </p>
              </div>
              <div className="work-hub__stats" aria-label="Work summary">
                <p>
                  <span>{String(studies.length).padStart(2, "0")}</span>
                  Platforms
                </p>
                <p>
                  <span>{String(useCaseCount).padStart(2, "0")}</span>
                  Use cases
                </p>
              </div>
            </div>
          </Reveal>

          <div className="work-hub__platforms">
            {studies.map((item, index) => (
              <PlatformStudy key={item.id} item={item} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <section className="work-usecases" aria-labelledby="use-cases-heading">
        <Container>
          <Reveal>
            <div className="work-usecases__intro">
              <p className="eyebrow">Client Project — Delivered Under QNVO Team Leadership · Client Confidential</p>
              <h2 id="use-cases-heading" className="work-hub__heading">
                Client Project — Delivered Under QNVO Team Leadership · Client Confidential
              </h2>
              <p className="work-hub__lede">
                These AI solutions were designed and delivered under QNVO Technologies&apos; team leadership. Client names
                and identifying details are withheld for confidentiality.
              </p>
              <p className="work-hub__lede">
                The eight AI client projects are listed on the{" "}
                <TextLink href="/use-cases/">AI use cases</TextLink> page.
              </p>
            </div>
          </Reveal>

          {groups.map((group) => {
            const groupId = `use-case-${group.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
            const tone = categoryTone[group.category] ?? 1;
            return (
              <div key={group.category} id={groupId} className="work-usecases__group scroll-mt-36">
                <Reveal>
                  <div className={`work-usecases__cat work-usecases__cat--t${tone}`}>
                    <span className="work-usecases__cat-icon">
                      <CategoryIcon category={group.category} />
                    </span>
                    <h3>{group.category}</h3>
                  </div>
                </Reveal>
                <div className="work-usecases__grid">
                  {group.items.map((item, index) => (
                    <UseCaseCard key={item.id} item={item} index={index} />
                  ))}
                </div>
              </div>
            );
          })}

          <Reveal>
            <p className="work-usecases__disclaimer">
              No client names, conversion rates, uptime percentages or testimonials are attached to these use cases. If a
              measured result is published later, it will be real and permissioned.
            </p>
            <p className="work-usecases__cta">
              <Link href={contactHref({ topic: "case-studies" })} className="btn btn-blue">
                Discuss a similar workflow
              </Link>
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="work-faq" aria-labelledby="case-faq-heading">
        <Container>
          <Reveal>
            <p className="eyebrow">Clarifications</p>
            <h2 id="case-faq-heading" className="work-hub__heading">
              Questions about this work
            </h2>
          </Reveal>
          <Reveal className="mt-8">
            <FaqList items={faqs} />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
