"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const CHIPS = [
  { x: "12%", y: "22%", delay: "0s", label: "AI" },
  { x: "78%", y: "18%", delay: "0.6s", label: "Web" },
  { x: "18%", y: "68%", delay: "1.1s", label: "SEO" },
  { x: "72%", y: "62%", delay: "1.7s", label: "Cloud" },
] as const;

/**
 * Motion language adapted from Arthean (orbital sphere + floating hex UI)
 * and Capellan (glow orbs + energy underlight) — remapped to QNVO cyan/teal.
 */
export function HeroAtmosphere() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const orbit = root.querySelector<HTMLElement>(".qx-orbit");
    if (!orbit) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        orbit.style.transform = `translate3d(${px * 18}px, ${py * 14}px, 0)`;
      });
    };

    const onLeave = () => {
      orbit.style.transform = "translate3d(0, 0, 0)";
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="qx-atmosphere" aria-hidden="true">
      <div className="qx-atmosphere__glow qx-atmosphere__glow--a" />
      <div className="qx-atmosphere__glow qx-atmosphere__glow--b" />
      <div className="qx-atmosphere__mesh" />

      <div className="qx-orbit">
        <span className="qx-orbit__ring qx-orbit__ring--1" />
        <span className="qx-orbit__ring qx-orbit__ring--2" />
        <span className="qx-orbit__ring qx-orbit__ring--3" />
        <span className="qx-orbit__core" />
        <span className="qx-orbit__trail" />
        {CHIPS.map((chip) => (
          <span
            key={chip.label}
            className="qx-orbit__chip"
            style={{ left: chip.x, top: chip.y, animationDelay: chip.delay }}
          >
            {chip.label}
          </span>
        ))}
      </div>

      <div className="qx-atmosphere__particles">
        {Array.from({ length: 18 }, (_, index) => (
          <i
            key={index}
            style={
              {
                ["--x"]: `${(index * 17) % 100}%`,
                ["--y"]: `${(index * 29) % 100}%`,
                ["--d"]: `${(index % 7) * 0.35}s`,
                ["--s"]: `${0.35 + (index % 5) * 0.12}`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
