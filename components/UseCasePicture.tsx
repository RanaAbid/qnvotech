import { existsSync } from "node:fs";
import path from "node:path";

type Props = {
  base: string;
  alt: string;
  width: number;
  height: number;
  widths: number[];
  sizes: string;
  priority?: boolean;
};

function srcSet(base: string, ext: "avif" | "webp", widths: number[]): string {
  const max = Math.max(...widths);
  return widths
    .map((width) => {
      const suffix = width === max ? "" : `-${width}`;
      return `${base}${suffix}.${ext} ${width}w`;
    })
    .join(", ");
}

function publicFile(urlPath: string): boolean {
  return existsSync(path.join(process.cwd(), "public", urlPath.replace(/^\//, "")));
}

/** Static AVIF/WebP picture so dashboard text stays sharp above the 1200px optimizer cap. */
export function UseCasePicture({ base, alt, width, height, widths, sizes, priority = false }: Props) {
  const jpg = `${base}.jpg`;
  if (!publicFile(jpg)) return null;

  const available = widths.filter((candidate) => {
    const suffix = candidate === Math.max(...widths) ? "" : `-${candidate}`;
    return publicFile(`${base}${suffix}.webp`) || candidate === width;
  });
  const candidates = available.length ? available : [width];
  const webp = publicFile(`${base}.webp`);
  const avif = publicFile(`${base}.avif`);

  return (
    <picture className="uc-picture">
      {avif ? <source type="image/avif" srcSet={srcSet(base, "avif", candidates)} sizes={sizes} /> : null}
      {webp ? <source type="image/webp" srcSet={srcSet(base, "webp", candidates)} sizes={sizes} /> : null}
      {/* eslint-disable-next-line @next/next/no-img-element -- picture fallback keeps native aspect ratio */}
      <img
        src={jpg}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
