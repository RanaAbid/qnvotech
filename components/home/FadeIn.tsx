import type { ReactNode } from "react";

/** Lightweight reveal wrapper — CSS-driven, no IntersectionObserver. */
export function FadeIn({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  return <div className={`qx-reveal is-on ${className}`.trim()}>{children}</div>;
}

export function Stagger({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`qx-stagger ${className}`.trim()}>{children}</div>;
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`qx-reveal is-on ${className}`.trim()}>{children}</div>;
}
