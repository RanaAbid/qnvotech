"use client";

import { useEffect, useRef, useState } from "react";

type RevealVariant = "rise" | "left" | "right" | "scale" | "blur";

export function Reveal({
  children,
  className = "",
  variant = "rise",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "wait" | "in">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    const seen = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (seen) {
      setState("in");
      return;
    }

    setState("wait");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("in");
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const motionClass =
    state === "wait" ? `reveal-wait reveal-${variant}` : state === "in" ? `reveal-in reveal-${variant}` : `reveal-${variant}`;

  return (
    <div className="reveal-scope">
      <div ref={ref} className={`${motionClass} ${className}`}>
        {children}
      </div>
    </div>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 560);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#" || (anchor.target && anchor.target !== "_self")) return;
      let hash = href.startsWith("#") ? href : "";
      if (!hash) {
        try {
          const url = new URL(anchor.href);
          if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
          hash = url.hash;
        } catch {
          return;
        }
      }
      let id = "";
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      event.preventDefault();
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - Math.max(margin, pad));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const root = document.documentElement;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      if (frame) cancelAnimationFrame(frame);
      if (reduce || Math.abs(top - window.scrollY) < 3) {
        window.scrollTo(0, top);
        root.style.scrollBehavior = previous;
      } else {
        const start = window.scrollY;
        const delta = top - start;
        const duration = Math.min(900, Math.max(480, Math.abs(delta) * 0.35));
        const t0 = performance.now();
        const step = (now: number) => {
          const progress = Math.min(1, (now - t0) / duration);
          const eased = 1 - (1 - progress) ** 3;
          window.scrollTo(0, start + delta * eased);
          if (progress < 1) frame = requestAnimationFrame(step);
          else {
            frame = 0;
            root.style.scrollBehavior = previous;
          }
        };
        frame = requestAnimationFrame(step);
      }
      const next = `${location.pathname}${location.search}${hash}`;
      if (`${location.pathname}${location.search}${location.hash}` !== next) {
        history.pushState(null, "", next);
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="back-top"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      <span className="sr-only">Back to top</span>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 14l6-6 6 6" />
      </svg>
    </button>
  );
}
