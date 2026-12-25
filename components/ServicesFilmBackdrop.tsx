"use client";

import { useEffect, useRef } from "react";

export function ServicesFilmBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    const section = node?.parentElement;
    if (!node || !section) return;

    const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = motionOk
      ? new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              section.classList.add("is-live");
              observer?.disconnect();
            }
          },
          { rootMargin: "120px 0px" },
        )
      : null;
    observer?.observe(section);

    if (!motionOk || window.matchMedia("(pointer: coarse)").matches) {
      return () => observer?.disconnect();
    }

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rect = section.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        node.style.setProperty("--film-tilt-x", `${(-y * 7).toFixed(2)}deg`);
        node.style.setProperty("--film-tilt-y", `${(x * 9).toFixed(2)}deg`);
      });
    };
    const onLeave = () => {
      node.style.setProperty("--film-tilt-x", "0deg");
      node.style.setProperty("--film-tilt-y", "0deg");
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      observer?.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="services-film-stage3d" aria-hidden="true">
      <div className="services-film-aurora services-film-aurora-a" />
      <div className="services-film-aurora services-film-aurora-b" />
      <div className="services-film-depth">
        <div className="services-film-scene">
          <div className="services-film-floor" />
          <div className="services-film-horizon" />
          <div className="services-film-ring services-film-ring-a" />
          <div className="services-film-ring services-film-ring-b" />
          <div className="services-film-ring services-film-ring-c" />
          <div className="services-film-plane services-film-plane-a" />
          <div className="services-film-plane services-film-plane-b" />
          <div className="services-film-plane services-film-plane-c" />
        </div>
      </div>
      <div className="services-film-beam" />
    </div>
  );
}
