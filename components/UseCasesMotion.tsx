"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function UseCasesMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const jumpLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>("[data-uc-jump]"));
    const setActive = (id: string) => {
      jumpLinks.forEach((link) => {
        if (link.dataset.ucJump === id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };
    const sections = jumpLinks
      .map((link) => document.getElementById(link.dataset.ucJump ?? ""))
      .filter((section): section is HTMLElement => Boolean(section));
    const syncActive = () => {
      const jump = root.querySelector<HTMLElement>(".uc-jump");
      const aim = (jump?.getBoundingClientRect().bottom ?? 120) + 28;
      let current = sections[0]?.id;
      let best = Number.POSITIVE_INFINITY;
      for (const section of sections) {
        const heading = section.querySelector("h2");
        const top = (heading ?? section).getBoundingClientRect().top;
        if (top > window.innerHeight - 24) continue;
        const distance = Math.abs(top - aim);
        if (distance < best) {
          best = distance;
          current = section.id;
        }
      }
      if (current) setActive(current);
    };
    syncActive();
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onJump = (event: Event) => {
      const link = event.currentTarget;
      if (!(link instanceof HTMLAnchorElement)) return;
      const id = link.dataset.ucJump;
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
      if (id) setActive(id);
    };
    jumpLinks.forEach((link) => link.addEventListener("click", onJump));

    if (reduce.matches) {
      return () => {
        window.removeEventListener("scroll", syncActive);
        window.removeEventListener("resize", syncActive);
        jumpLinks.forEach((link) => link.removeEventListener("click", onJump));
      };
    }

    let cancelled = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !rootRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const cleanups: Array<() => void> = [];
      const context = gsap.context(() => {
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
          cleanups.push(() => {
            frame.removeEventListener("pointermove", onMove);
            frame.removeEventListener("pointerleave", onLeave);
          });
        });
      }, root);

      revert = () => {
        cleanups.forEach((cleanup) => cleanup());
        context.revert();
      };
    })();

    return () => {
      cancelled = true;
      revert?.();
      window.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
      jumpLinks.forEach((link) => link.removeEventListener("click", onJump));
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
