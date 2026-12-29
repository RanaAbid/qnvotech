"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { products } from "@/content/products";

const homeOrder = ["my-pos", "qnvochat", "qnvolink", "budgetiq", "securedesk-ai", "qnvovoice", "brain", "dump"] as const;

const blurbs: Record<(typeof homeOrder)[number], string> = {
  "my-pos": "Track sales, inventory and purchases from the checkout counter.",
  qnvochat: "Manage WhatsApp leads, appointments and replies in one inbox.",
  qnvolink: "Let a voice agent take WhatsApp calls and bring in your team when needed.",
  budgetiq: "Log expenses by voice or text and plan a monthly budget on your device.",
  "securedesk-ai": "Organize IT and security requests with a shared help desk.",
  qnvovoice: "Turn job interviews into structured notes for your hiring team.",
  brain: "Coordinate AI agents across support, recruiting and scheduling.",
  dump: "Capture a thought on the go with a voice note or a few words.",
};

function ProductIcon({ slug }: { slug: string }) {
  const common = {
    viewBox: "0 0 24 24",
    width: 22,
    height: 22,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (slug === "my-pos") {
    return (
      <svg {...common}>
        <path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7" />
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <path d="M2 7h20v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0A2 2 0 0 1 2 10Z" />
      </svg>
    );
  }
  if (slug === "qnvochat") {
    return (
      <svg {...common}>
        <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z" />
        <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
      </svg>
    );
  }
  if (slug === "qnvolink") {
    return (
      <svg {...common}>
        <path d="M2 10v4" />
        <path d="M6 6v12" />
        <path d="M10 3v18" />
        <path d="M14 8v8" />
        <path d="M18 5v14" />
        <path d="M22 10v4" />
      </svg>
    );
  }
  if (slug === "budgetiq") {
    return (
      <svg {...common}>
        <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3v3a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5" />
      </svg>
    );
  }
  if (slug === "securedesk-ai") {
    return (
      <svg {...common}>
        <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
        <path d="M21 16a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2Z" />
        <path d="M3 16a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2Z" />
      </svg>
    );
  }
  if (slug === "qnvovoice") {
    return (
      <svg {...common}>
        <rect width="8" height="4" x="8" y="2" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    );
  }
  if (slug === "brain") {
    return (
      <svg {...common}>
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
      <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
    </svg>
  );
}

export function HomeProducts() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState({ width: 37.5, shift: 0 });

  const items = homeOrder
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is (typeof products)[number] => Boolean(product));

  const sync = () => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.clientWidth;
    const full = track.scrollWidth;
    const pos = track.scrollLeft;
    setCanPrev(pos > 1);
    setCanNext(pos + width < full - 1);
    setProgress({
      width: full ? (100 * width) / full : 100,
      shift: width ? (100 * pos) / width : 0,
    });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const slide = (direction: number) => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const second = track?.children[1] as HTMLElement | undefined;
    if (!track || !first) return;
    const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="studio-products" id="products" aria-labelledby="products-heading">
      <div className="studio-wrap studio-section">
        <p className="studio-kicker">
          <i aria-hidden="true" />
          Our products
        </p>
        <div className="studio-sec-head">
          <h2 id="products-heading">
            Built at QNVO<span>.</span>
          </h2>
          <div className="studio-slide-btns">
            <Link href="/products/" className="studio-outline">
              All products
            </Link>
            <button type="button" aria-label="Previous products" disabled={!canPrev} onClick={() => slide(-1)}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button type="button" aria-label="Next products" disabled={!canNext} onClick={() => slide(1)}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
        <div className="studio-slides" ref={trackRef} onScroll={sync}>
          {items.map((product) => (
            <Link key={product.slug} href={`/products/${product.slug}/`} className="studio-product">
              <span className="studio-product-crop">
                <img
                  src={`${product.heroImage}-800.webp`}
                  alt=""
                  width={800}
                  height={552}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <h3>
                <ProductIcon slug={product.slug} />
                {product.shortName}
              </h3>
              <p>{blurbs[product.slug as (typeof homeOrder)[number]]}</p>
            </Link>
          ))}
        </div>
        <div className="studio-pagination" aria-hidden="true">
          <i style={{ width: `${progress.width}%`, transform: `translateX(${progress.shift}%)` }} />
        </div>
      </div>
    </section>
  );
}
