"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function UseCasesMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !rootRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const heroBits = root.querySelectorAll<HTMLElement>("[data-uc-hero-motion]");
        gsap.from(heroBits, {
          y: 16,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          immediateRender: false,
        });

        root.querySelectorAll<HTMLElement>("[data-uc-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        });

        const desktop = window.matchMedia("(pointer: fine) and (min-width: 960px)");
        if (!desktop.matches) return;

        root.querySelectorAll<HTMLElement>("[data-uc-parallax]").forEach((el) => {
          gsap.to(el, {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        });

        root.querySelectorAll<HTMLElement>("[data-uc-tilt]").forEach((frame) => {
          const rotateX = gsap.quickTo(frame, "rotationX", { duration: 0.45, ease: "power2.out" });
          const rotateY = gsap.quickTo(frame, "rotationY", { duration: 0.45, ease: "power2.out" });
          const onMove = (event: PointerEvent) => {
            const box = frame.getBoundingClientRect();
            const px = (event.clientX - box.left) / box.width - 0.5;
            const py = (event.clientY - box.top) / box.height - 0.5;
            rotateY(px * 4);
            rotateX(py * -4);
          };
          const onLeave = () => {
            rotateX(0);
            rotateY(0);
          };
          frame.addEventListener("pointermove", onMove);
          frame.addEventListener("pointerleave", onLeave);
          ctx.add(() => {
            frame.removeEventListener("pointermove", onMove);
            frame.removeEventListener("pointerleave", onLeave);
          });
        });
      }, root);

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
