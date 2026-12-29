"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  {
    id: "ai",
    label: "AI agents & automation",
    copy: "Give routine tasks to an AI agent. It can qualify leads, book appointments and pass complex questions to your team.",
    href: "/services/ai-agent-development/",
    image: "/images/hero-systems",
    alt: "Software team working together",
    icon: "brain",
  },
  {
    id: "web",
    label: "Web & ecommerce",
    copy: "Launch a storefront or a web app with a fast checkout, clear navigation and content your team can edit.",
    href: "/services/web-development/",
    image: "/images/hero-web",
    alt: "Web and ecommerce workspace",
    icon: "layout",
  },
  {
    id: "software",
    label: "Custom software & ERP",
    copy: "Connect sales, stock and finance in a single system that follows your approval process.",
    href: "/services/enterprise-software-development/",
    image: "/images/hero-team",
    alt: "Team reviewing a custom software workflow",
    icon: "blocks",
  },
  {
    id: "cloud",
    label: "Cloud & cybersecurity",
    copy: "Set up cloud infrastructure, control access and test how your team will recover from an outage.",
    href: "/services/cloud-devops/",
    image: "/images/hero-cloud",
    alt: "Cloud infrastructure and security context",
    icon: "cloud",
  },
  {
    id: "seo",
    label: "SEO & digital marketing",
    copy: "Find the technical issues keeping your pages out of search results and plan which fixes to tackle first.",
    href: "/services/technical-seo/",
    image: "/images/hero-growth",
    alt: "Search and growth planning",
    icon: "chart",
  },
] as const;

function ServiceIcon({ name }: { name: (typeof services)[number]["icon"] }) {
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
  if (name === "brain") {
    return (
      <svg {...common}>
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M9 13a4.5 4.5 0 0 0 3-4" />
        <path d="M12 13h4" />
        <path d="M12 8h8" />
        <path d="M16 8V5a2 2 0 0 1 2-2" />
      </svg>
    );
  }
  if (name === "layout") {
    return (
      <svg {...common}>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    );
  }
  if (name === "blocks") {
    return (
      <svg {...common}>
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </svg>
    );
  }
  if (name === "cloud") {
    return (
      <svg {...common}>
        <path d="M17.5 19H7a5 5 0 1 1 .9-9.9 6 6 0 0 1 11.3 2.1A4 4 0 0 1 17.5 19Z" />
        <path d="M12 12v4" />
        <path d="m10 14 2 2 2-2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 3 3 5-6" />
    </svg>
  );
}

export function HomeServices() {
  const [open, setOpen] = useState(0);
  const active = services[open] ?? services[0];

  return (
    <section className="studio-section" id="services" aria-labelledby="services-heading">
      <div className="studio-wrap">
        <p className="studio-kicker">
          <i aria-hidden="true" />
          Our services
        </p>
        <div className="studio-sec-head">
          <h2 id="services-heading">
            What we build<span>.</span>
          </h2>
          <Link href="/services/" className="studio-outline">
            All services
          </Link>
        </div>
        <div className="studio-service-grid">
          <div className="studio-service-photo">
            <img
              src={`${active.image}-800.webp`}
              srcSet={`${active.image}-800.webp 800w, ${active.image}-1200.webp 1200w, ${active.image}.webp 1600w`}
              sizes="(max-width: 740px) 90vw, 46vw"
              alt={active.alt}
              width={1600}
              height={1067}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="studio-service-list">
            {services.map((service, index) => {
              const expanded = open === index;
              return (
                <div className="studio-service-row" key={service.id}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`home-service-${service.id}`}
                    onClick={() => setOpen(expanded ? -1 : index)}
                  >
                    <ServiceIcon name={service.icon} />
                    {service.label}
                    <svg className="studio-service-plus" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                  </button>
                  <div className="studio-service-copy" id={`home-service-${service.id}`} hidden={!expanded}>
                    <p>{service.copy}</p>
                    <Link href={service.href}>Explore service</Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
