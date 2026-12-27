import Link from "next/link";
import type { Service } from "@/lib/data";

export function ServiceCard({ service, heading = "h3", featured = false }: { service: Service; heading?: "h2" | "h3"; featured?: boolean }) {
  const Title = heading;
  const icon = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={service.icon} alt="" width={32} height={32} decoding="async" loading="lazy" />
  );

  if (featured) {
    return (
      <Link href={`/services/${service.slug}/`} className="service-card service-card--featured group">
        <span className="hero-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <span className="icon-tile relative bg-white">{icon}</span>
        <span className="relative flex min-w-0 flex-1 flex-col">
          <Title className="font-display text-[1.45rem] font-semibold leading-tight text-white md:text-[1.65rem]">{service.title}</Title>
          <p className="mt-3 flex-1 text-base leading-relaxed text-offwhite">{service.card}</p>
          <span className="card-arrow mt-5 font-semibold text-white">Read more</span>
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={`/services/${service.slug}/`}
      className="service-card group flex h-full flex-col rounded-3xl bg-white p-6 shadow-[0_14px_36px_rgba(2,40,95,0.08)]"
    >
      <span className="icon-tile">{icon}</span>
      <Title className="relative mt-5 font-display text-xl font-semibold text-navy">{service.title}</Title>
      <p className="relative mt-3 flex-1 text-base leading-relaxed">{service.card}</p>
      <span className="card-arrow relative mt-5 font-semibold text-blue">Read more</span>
    </Link>
  );
}
