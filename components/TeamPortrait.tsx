"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type Props = {
  slug: string;
  name: string;
  sizes: string;
  /** CSS object-position so the face stays in frame. */
  facePosition?: string;
  className?: string;
  priority?: boolean;
};

const EXT_CHAIN = ["jpg", "png", "webp", "svg"] as const;

function buildChain(slug: string, preferredExt?: string) {
  const start = preferredExt && EXT_CHAIN.includes(preferredExt as (typeof EXT_CHAIN)[number])
    ? preferredExt
    : "jpg";
  const ordered = [start, ...EXT_CHAIN.filter((ext) => ext !== start)];
  return ordered.map((ext) => `/team/${slug}.${ext}`);
}

/** Prefers real photo; falls back through png/webp/svg. Face-focused crop by default. */
export function TeamPortrait({
  slug,
  name,
  sizes,
  facePosition = "center 22%",
  className = "",
  priority = false,
}: Props) {
  const chain = useMemo(() => {
    // Prefer the denser Ammar PNG when present.
    if (slug === "ammar-zaib") return buildChain(slug, "png");
    return buildChain(slug, "jpg");
  }, [slug]);

  const [index, setIndex] = useState(0);
  const src = chain[Math.min(index, chain.length - 1)];
  const isSvg = src.endsWith(".svg");

  return (
    <Image
      src={src}
      alt={`${name} — team portrait`}
      fill
      priority={priority}
      unoptimized
      sizes={sizes}
      className={`team-portrait ${className}`.trim()}
      style={{ objectPosition: facePosition }}
      onError={() => {
        setIndex((current) => Math.min(current + 1, chain.length - 1));
      }}
      onLoadingComplete={(img) => {
        // Guard against HTML/SVG mistakenly served as .jpg
        if (!isSvg && img.naturalWidth < 2) {
          setIndex((current) => Math.min(current + 1, chain.length - 1));
        }
      }}
    />
  );
}
