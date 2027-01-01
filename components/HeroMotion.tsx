"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  copy: string;
};

/** First slide is the homepage H1. Later slides stay in the DOM for crawlers. */
const slides: HeroSlide[] = [
  {
    id: "software",
    eyebrow: "Software development company",
    title: "Custom software",
    accent: "& AI agents.",
    copy: "We build web apps, ERP systems and intelligent automation around the way your business works.",
  },
  {
    id: "ai",
    eyebrow: "AI agent development",
    title: "AI agents",
    accent: "& automation.",
    copy: "Give routine tasks to an AI agent. It can qualify leads, book appointments and pass complex questions to your team.",
  },
  {
    id: "web",
    eyebrow: "Web development company",
    title: "Web apps",
    accent: "& ecommerce.",
    copy: "Launch a storefront or a web app with clear navigation, a fast checkout and content your team can edit.",
  },
  {
    id: "erp",
    eyebrow: "Custom software and ERP",
    title: "ERP systems",
    accent: "& workflows.",
    copy: "Connect sales, stock and finance in one system that follows the approval process your team already uses.",
  },
  {
    id: "cloud",
    eyebrow: "Cloud and cybersecurity",
    title: "Cloud setup",
    accent: "& security.",
    copy: "Set up cloud infrastructure, control access and plan how the team recovers if a system goes down.",
  },
];

const INTERVAL_MS = 6500;
const FRAME_COUNT = 85;
const START_FRAME = 34;

function frameSrc(frame: number) {
  return `/hero-motion/${frame}.webp`;
}

export function HeroPanel() {
  const labelId = useId();
  const heroRef = useRef<HTMLElement | null>(null);
  const artRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoplayArmed, setAutoplayArmed] = useState(false);
  const [ready, setReady] = useState(false);
  const [motionOn, setMotionOn] = useState(true);
  const reduceMotion = useRef(false);

  const goTo = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    if (reduceMotion.current || saveData) {
      setPaused(true);
      setMotionOn(false);
    }
    const timer = window.setTimeout(() => setReady(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const arm = () => setAutoplayArmed(true);
    window.addEventListener("pointerdown", arm, { once: true, passive: true });
    window.addEventListener("keydown", arm, { once: true });
    return () => {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
    };
  }, []);

  useEffect(() => {
    if (!autoplayArmed || paused || reduceMotion.current) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [autoplayArmed, paused]);

  useEffect(() => {
    const hero = heroRef.current;
    const art = artRef.current;
    const image = imageRef.current;
    if (!hero || !art || !image || !motionOn || reduceMotion.current) return;

    let seen = false;
    let running = false;
    let clock = 0.42;
    let yaw = 0;
    let target = 0;
    let tilt = 0;
    let lean = 0;
    let last = 0;
    let shown = START_FRAME;
    let frameId = 0;
    const frames = framesRef.current;

    const preload = () => {
      if (frames.length) return;
      const order = Array.from({ length: FRAME_COUNT }, (_, i) => i).sort(
        (a, b) => Math.abs(a - 52) - Math.abs(b - 52),
      );
      const fetchNext = () => {
        const next = order.shift();
        if (next === undefined) return;
        const pending = new Image();
        frames[next] = pending;
        pending.onload = fetchNext;
        pending.onerror = fetchNext;
        pending.src = frameSrc(next);
      };
      for (let i = 0; i < 4; i += 1) fetchNext();
    };

    const tick = (now: number) => {
      if (!seen || document.hidden) {
        running = false;
        return;
      }
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      clock += dt * 0.65;
      yaw += (target - yaw) * dt * 4;
      tilt += (lean - tilt) * dt * 4;
      const frame = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(42 + 25 * Math.sin(clock) + yaw)));
      const loaded = frames[frame];
      if (frame !== shown && loaded?.naturalWidth) {
        image.src = loaded.src;
        shown = frame;
      }
      image.style.transform = `rotate(${tilt}deg)`;
      frameId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (seen && !running && !document.hidden) {
        preload();
        running = true;
        last = performance.now();
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      seen = Boolean(entry?.isIntersecting);
      start();
    });
    observer.observe(hero);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = art.getBoundingClientRect();
      target = Math.max(-19, Math.min(19, ((event.clientX - box.left) / box.width - 0.5) * 43));
      lean = ((event.clientY - box.top) / box.height - 0.5) * 9;
    };
    const onLeave = () => {
      target = 0;
      lean = 0;
    };
    const onVisibility = () => start();

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [motionOn]);

  const active = slides[index];

  return (
    <section
      ref={heroRef}
      className={`studio-hero${ready ? " is-ready" : ""}${motionOn ? "" : " is-paused"}`}
      aria-labelledby={labelId}
    >
      <div className="studio-hero-dots" aria-hidden="true" />
      <svg className="studio-hero-waves" viewBox="0 0 1440 650" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="studio-wave" x1="0" x2="1">
            <stop stopColor="#84bffe" />
            <stop offset=".3" stopColor="#cdeaff" />
            <stop offset=".58" stopColor="#7eaefd" />
            <stop offset="1" stopColor="#53e4d1" />
          </linearGradient>
        </defs>
        <g stroke="url(#studio-wave)" strokeWidth=".75">
          {Array.from({ length: 28 }, (_, i) => (
            <path
              key={i}
              d={`M-10 ${500 + i * 4} C 360 ${710 + i * 6} 560 ${390 + i * 9} 908 ${516 + i * 4} S 1280 ${540 - i * 8} 1500 ${325 - i * 4}`}
            />
          ))}
        </g>
      </svg>

      <div className="studio-hero-stage">
        <div
          className="studio-hero-copy"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            if (!reduceMotion.current) setPaused(false);
          }}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node) && !reduceMotion.current) {
              setPaused(false);
            }
          }}
        >
          <p id={labelId} className="sr-only">
            QNVO Technologies services
          </p>
          <div className="studio-hero-stack">
            {slides.map((slide, slideIndex) => {
              const isOn = slideIndex === index;
              const TitleTag = slideIndex === 0 ? "h1" : "p";
              return (
                <div
                  key={slide.id}
                  className={`studio-hero-slide${isOn ? " is-on" : ""}`}
                  {...(!isOn ? { inert: true } : {})}
                >
                  <p className="studio-hero-eyebrow">
                    <i aria-hidden="true" />
                    {slide.eyebrow}
                  </p>
                  <TitleTag className="studio-hero-title">
                    {slide.title}
                    <em>{slide.accent}</em>
                  </TitleTag>
                  <p className="studio-hero-lede">{slide.copy}</p>
                </div>
              );
            })}
          </div>
          <div className="studio-hero-cta">
            <Link href="/contact/" className="btn btn-blue" data-cta="hero_contact">
              Start a project
            </Link>
            <Link href="/watch/" className="studio-hero-reel">
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5-11-6.5z" />
                </svg>
              </span>
              Watch showreel
            </Link>
          </div>
          <div className="studio-hero-controls">
            <div className="studio-hero-dots-nav" role="group" aria-label="Hero slides">
              {slides.map((slide, slideIndex) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-current={slideIndex === index ? "true" : undefined}
                  aria-label={`Show slide ${slideIndex + 1}: ${slide.eyebrow}`}
                  className={`studio-hero-dot${slideIndex === index ? " is-on" : ""}`}
                  onClick={() => goTo(slideIndex)}
                />
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              Slide {index + 1} of {slides.length}: {active.eyebrow}
            </p>
          </div>
        </div>

        <div ref={artRef} className="studio-hero-art" aria-hidden="true">
          <div className="studio-hero-floor" />
          <div className="studio-hero-rings">
            <i />
            <i />
            <i />
          </div>
          <div className="studio-hero-spin">
            <img
              ref={imageRef}
              className="studio-hero-q"
              src={frameSrc(START_FRAME)}
              alt=""
              width={755}
              height={755}
              fetchPriority="high"
            />
          </div>
          <img className="studio-hero-cube is-a" src="/hero-motion/blue.webp" alt="" width={80} height={80} />
          <img className="studio-hero-cube is-b" src="/hero-motion/mint.webp" alt="" width={90} height={90} />
          <img className="studio-hero-cube is-c" src="/hero-motion/blue.webp" alt="" width={48} height={48} />
          <span className="studio-hero-spark is-1" />
          <span className="studio-hero-spark is-2" />
          <span className="studio-hero-spark is-3" />
          <span className="studio-hero-bead is-1" />
          <span className="studio-hero-bead is-2" />
          <span className="studio-hero-bead is-3" />
        </div>
      </div>

      <button
        type="button"
        className="studio-hero-motion"
        aria-pressed={!motionOn}
        aria-label={motionOn ? "Pause animation" : "Play animation"}
        onClick={() => setMotionOn((value) => !value)}
      >
        {motionOn ? "Pause" : "Play"}
      </button>
    </section>
  );
}
