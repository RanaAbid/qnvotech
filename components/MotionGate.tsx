"use client";

import { useEffect, useRef } from "react";

/** Starts section animations only after the host is near the viewport. */
export function MotionGate() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          host.classList.add("is-live");
          observer.disconnect();
        }
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}
