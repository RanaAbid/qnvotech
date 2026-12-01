"use client";

import Image from "next/image";

type Props = {
  slug: string;
  name: string;
  sizes: string;
  /** CSS object-position so the face stays in frame. */
  facePosition?: string;
  className?: string;
  priority?: boolean;
};

/** Known public files — avoids 404 probes for missing jpg/png/webp. */
const PHOTO_SRC: Record<string, string> = {
  "abid-nazir": "/team/abid-nazir.jpg",
  "usama-khalid": "/team/usama-khalid.jpg",
  "zeeshan-zulfiqar": "/team/zeeshan-zulfiqar.jpg",
  "muhammad-shahbaz": "/team/muhammad-shahbaz.jpg",
  "ammar-zaib": "/team/ammar-zaib.png",
  "talha-kaleem": "/team/talha-kaleem.jpg",
  "mubashir-naeem": "/team/mubashir-naeem.jpg",
  "arslan-ijaz": "/team/arslan-ijaz.jpg",
  "saira-maryum": "/team/saira-maryum.svg",
  "amna-ijaz": "/team/amna-ijaz.svg",
};

export function TeamPortrait({
  slug,
  name,
  sizes,
  facePosition = "center 22%",
  className = "",
  priority = false,
}: Props) {
  const src = PHOTO_SRC[slug] ?? `/team/${slug}.svg`;
  const isSvg = src.endsWith(".svg");

  return (
    <Image
      src={src}
      alt={isSvg ? "" : `${name} — team portrait`}
      fill
      priority={priority}
      unoptimized={isSvg}
      sizes={sizes}
      className={`team-portrait ${className}`.trim()}
      style={{ objectPosition: facePosition }}
    />
  );
}
