"use client";

import { useEffect, useState } from "react";
import { LogoGlobe } from "@/components/LogoGlobe";
import { LOGO_INTRO_STORAGE_KEY, shouldSkipLogoIntroForLab } from "@/lib/logo-intro";

export { LOGO_INTRO_STORAGE_KEY };

function shouldSkipIntro(): boolean {
  try {
    if (new URLSearchParams(window.location.search).get("intro") === "1") {
      window.sessionStorage.removeItem(LOGO_INTRO_STORAGE_KEY);
      return false;
    }
  } catch {
    // ignore
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  if (shouldSkipLogoIntroForLab()) return true;
  try {
    if (window.sessionStorage.getItem(LOGO_INTRO_STORAGE_KEY) === "1") return true;
  } catch {
    // Private mode: still allow once for this mount.
  }
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (connection?.saveData) return true;
  if (connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g") return true;
  return false;
}

function clearIntroLock(previousOverflow: string) {
  document.documentElement.classList.remove("qnvo-intro", "qnvo-intro-ready");
  document.documentElement.classList.add("qnvo-intro-skip");
  document.body.style.overflow = previousOverflow;
  document.getElementById("qnvo-intro-shell")?.setAttribute("hidden", "");
}

/**
 * First-visit brand intro. A server-rendered shell + blocking script covers first
 * paint; this component takes over as soon as JS hydrates (no late “boot” delay).
 */
export function LogoIntro() {
  const [phase, setPhase] = useState<"show" | "out" | "done">("show");

  useEffect(() => {
    const root = document.documentElement;
    const previous = document.body.style.overflow;
    const alreadySkipped = root.classList.contains("qnvo-intro-skip");

    if (alreadySkipped || shouldSkipIntro()) {
      clearIntroLock(previous);
      setPhase("done");
      return;
    }

    let cancelled = false;
    const timers: number[] = [];

    root.classList.add("qnvo-intro", "qnvo-intro-ready");
    root.classList.remove("qnvo-intro-skip");
    document.body.style.overflow = "hidden";
    document.getElementById("qnvo-intro-shell")?.setAttribute("hidden", "");
    setPhase("show");

    timers.push(
      window.setTimeout(() => {
        if (!cancelled) setPhase("out");
      }, 3000),
    );
    timers.push(
      window.setTimeout(() => {
        if (cancelled) return;
        try {
          window.sessionStorage.setItem(LOGO_INTRO_STORAGE_KEY, "1");
        } catch {
          // ignore
        }
        clearIntroLock(previous);
        setPhase("done");
      }, 3700),
    );

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = previous;
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`logo-intro${phase === "out" ? " is-out" : ""}`} role="presentation" aria-hidden="true">
      <div className="logo-intro-grid" />
      <div className="logo-intro-core">
        <LogoGlobe />
        <p className="logo-intro-tag">QNVO Technologies</p>
        <p className="logo-intro-sub">Quality · Next-Gen · Vision · Operations</p>
      </div>
    </div>
  );
}
