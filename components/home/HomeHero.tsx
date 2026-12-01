"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { PictureFill } from "@/components/OptimizedImage";
import { HeroAtmosphere } from "./HeroAtmosphere";

type HeroSlide = {
  id: string;
  theme: string;
  eyebrow: string;
  title: string;
  line: string;
  copy: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
  base: string;
  alt: string;
};

const slides: HeroSlide[] = [
  {
    id: "enterprise",
    theme: "Technology services",
    eyebrow: "AI, web development and SEO company",
    title: "AI Agent, Web Development & Technology Services Company",
    line: "Enterprise software, ERP and automation shaped around a written scope.",
    copy: "QNVO Technologies is a technology services company for AI, web development, ecommerce, cloud, cybersecurity and technical SEO. Contact us to discuss a project. This site does not publish client names, prices or guaranteed search rankings.",
    primary: { href: "/contact/", label: "Discuss your project" },
    secondary: { href: "/services/", label: "Explore our services" },
    base: "/images/hero-systems",
    alt: "Team reviewing systems and dashboards on dual monitors",
  },
  {
    id: "ai",
    theme: "AI agents & automation",
    eyebrow: "AI agent development company",
    title: "AI Agent Development and AI Automation Services",
    line: "Bounded AI tasks you can define, review and keep inside an approved tool set.",
    copy: "Discuss AI agent development company services, AI business process automation and machine learning for a prediction task with evaluation data you can provide. Outcomes are scoped in writing — not promised as autonomous operations.",
    primary: { href: "/services/ai-agent-development/", label: "AI agent development" },
    secondary: { href: "/services/#svc-group-ai", label: "All AI services" },
    base: "/images/hero-team",
    alt: "Colleagues collaborating on an AI workflow on a laptop",
  },
  {
    id: "web",
    theme: "Web & commerce",
    eyebrow: "Web development company",
    title: "Web, Ecommerce, Shopify and WordPress Development",
    line: "Business websites and storefronts — built for editors, buyers and search engines to read.",
    copy: "Browse web development company services, ecommerce website development, Shopify development, WordPress development, Wix, mobile apps and UI/UX design. Each page states who it is for and what a typical scope can include.",
    primary: { href: "/services/web-development/", label: "Web development" },
    secondary: { href: "/services/#svc-group-web-commerce", label: "Web and commerce" },
    base: "/images/hero-web",
    alt: "Designers reviewing a website layout together",
  },
  {
    id: "cloud",
    theme: "Cloud & security",
    eyebrow: "Cloud DevOps and cybersecurity",
    title: "Cloud DevOps, Cybersecurity and IT Support Services",
    line: "Environments, hardening and helpdesk coverage with access written into the agreement.",
    copy: "Talk through cloud DevOps, cybersecurity risk management, website security optimization, data backup and IT helpdesk support for systems you authorize — without invented uptime SLAs or 24/7 claims on this page.",
    primary: { href: "/services/cloud-devops/", label: "Cloud and DevOps" },
    secondary: { href: "/services/#svc-group-cloud-security", label: "Cloud and security" },
    base: "/images/hero-cloud",
    alt: "Engineers reviewing cloud and infrastructure systems",
  },
  {
    id: "growth",
    theme: "Technical SEO",
    eyebrow: "Technical SEO for Google",
    title: "Technical SEO and Digital Marketing Setup Services",
    line: "Google crawlability, metadata and campaign setup — rankings and lead volume are not guaranteed here.",
    copy: "Explore technical SEO services for Google and search engines, plus digital marketing campaign setup and industry pages for banking, retail, healthcare and more. Prefer examples? Browse platforms and use cases without invented client wins.",
    primary: { href: "/services/technical-seo/", label: "Technical SEO" },
    secondary: { href: "/industries/", label: "Explore industries" },
    base: "/images/hero-growth",
    alt: "Marketers reviewing SEO and growth dashboards",
  },
];

const INTERVAL_MS = 7200;

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function HomeHero() {
  const labelId = useId();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const reduceMotion = useRef(false);

  const goTo = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion.current) setPaused(true);
    const timer = window.setTimeout(() => setReady(true), 400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion.current) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = slides[index];
  const pause = () => setPaused(true);
  const resume = () => {
    if (!reduceMotion.current) setPaused(false);
  };

  return (
    <section
      className={`qx-hero${ready ? " is-ready" : ""}`}
      data-hero="cinematic-v2"
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) resume();
      }}
    >
      <div className="qx-hero__media" aria-hidden="true">
        {slides.map((slide, slideIndex) => (
          <div key={slide.id} className={`qx-hero__shot${slideIndex === index ? " is-on" : ""}`}>
            {slideIndex === index || Math.abs(slideIndex - index) <= 1 ? (
              <PictureFill
                base={slide.base}
                alt=""
                sizes="100vw"
                priority={slideIndex === 0}
                responsive
                width={1600}
                height={1067}
              />
            ) : null}
          </div>
        ))}
        <div className="qx-hero__veil" />
        <div className="qx-hero__glow" />
        <div className="qx-hero__grain" />
        <HeroAtmosphere />
      </div>

      <div className="qx-hero__inner">
        <div className="qx-hero__stage">
          <p className="qx-hero__brand qx-anim-in" aria-label="QNVO Technologies">
            <span className="qx-hero__q">
              Q<span className="qx-hero__slash" aria-hidden="true" />
            </span>
            N<span className="qx-hero__v">V</span>O
            <span className="qx-hero__brand-sub">Technologies</span>
          </p>

          <p id={labelId} className="sr-only">
            Featured QNVO Technologies service themes
          </p>

          <div className="qx-hero__copy-wrap">
            {slides.map((slide, slideIndex) => {
              const isOn = slideIndex === index;
              const TitleTag = slideIndex === 0 ? "h1" : "p";
              return (
                <div
                  key={slide.id}
                  className={`qx-hero__copy${isOn ? " is-on" : ""}`}
                  {...(!isOn ? { inert: true } : {})}
                >
                  <p className="qx-hero__eyebrow">{slide.eyebrow}</p>
                  <TitleTag className="qx-hero__title">{slide.title}</TitleTag>
                  <p className="qx-hero__line">{slide.line}</p>
                  <p className="qx-hero__body">{slide.copy}</p>
                  <div className="qx-hero__cta">
                    <Link href={slide.primary.href} className="btn btn-blue qx-btn" tabIndex={isOn ? undefined : -1}>
                      {slide.primary.label}
                      <Arrow />
                    </Link>
                    <Link href={slide.secondary.href} className="qx-btn-ghost" tabIndex={isOn ? undefined : -1}>
                      {slide.secondary.label}
                      <Arrow />
                    </Link>
                  </div>
                </div>
              );
            })}
            <p className="sr-only" aria-live="polite">
              Slide {index + 1} of {slides.length}: {active.eyebrow}
            </p>
          </div>
        </div>

        <div className="qx-hero__rail">
          <p className="qx-hero__rail-label">Themes</p>
          <div className="qx-hero__themes" role="group" aria-label="Hero slides">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                className={`qx-hero__theme${slideIndex === index ? " is-on" : ""}`}
                aria-current={slideIndex === index ? "true" : undefined}
                onClick={() => goTo(slideIndex)}
              >
                <span>{String(slideIndex + 1).padStart(2, "0")}</span>
                <span>{slide.theme}</span>
                {slideIndex === index && !paused ? (
                  <i
                    key={`${slide.id}-${paused}`}
                    className="qx-hero__theme-bar"
                    style={{ animationDuration: `${INTERVAL_MS}ms` }}
                  />
                ) : null}
              </button>
            ))}
          </div>

          <div className="qx-hero__tools">
            <button type="button" className="qx-hero__tool" aria-label="Previous slide" onClick={() => goTo(index - 1)}>
              ‹
            </button>
            <button type="button" className="qx-hero__tool" aria-label="Next slide" onClick={() => goTo(index + 1)}>
              ›
            </button>
            <button
              type="button"
              className="qx-hero__tool qx-hero__tool--text"
              aria-pressed={paused}
              aria-label={paused ? "Play slides" : "Pause slides"}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "Play" : "Pause"}
            </button>
            <p className="qx-hero__count">
              {String(index + 1).padStart(2, "0")}
              <span>/</span>
              {String(slides.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
