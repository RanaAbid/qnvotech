"use client";

import { useEffect, useState } from "react";
import type { PricingLine } from "@/content/leads";

export function PricingJumpNav({ lines }: { lines: PricingLine[] }) {
  const [active, setActive] = useState(lines[0]?.id ?? "");

  useEffect(() => {
    const nodes = lines
      .map((line) => document.getElementById(line.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;
        if (id) setActive(id);
      },
      { rootMargin: "-28% 0px -48% 0px", threshold: [0.15, 0.35, 0.55] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [lines]);

  return (
    <nav className="lead-price-jump" aria-label="Service lines">
      {lines.map((line) => {
        const isActive = active === line.id;
        return (
          <a
            key={line.id}
            href={`#${line.id}`}
            className={`lead-price-jump__chip lead-price-jump__chip--${line.accent}${isActive ? " is-active" : ""}`}
            aria-current={isActive ? "true" : undefined}
          >
            <span className="lead-price-jump__dot" aria-hidden="true" />
            {line.title}
          </a>
        );
      })}
    </nav>
  );
}
