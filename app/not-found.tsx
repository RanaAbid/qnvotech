import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { publicEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found on This Site | QNVO Technologies",
  description:
    "This page is not on the QNVO Technologies website. Go back to the homepage, browse services, or contact info@qnvotech.com about a project.",
  robots: { index: false, follow: false },
  // No alternates.canonical — 404 must not declare a self-URL or inherit the home canonical.
};

export default function NotFound() {
  return (
    <section className="page-banner text-white">
      <Container className="relative z-10 py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber">404</p>
        <h1 className="mt-3 font-display text-[2rem] font-bold text-white md:text-[2.75rem]">Page not found</h1>
        <p className="mt-4 text-lg text-offwhite">
          That address is not part of this website. Use the links below, or email{" "}
          <a className="qnvo-link qnvo-link--on-dark" href={`mailto:${publicEmail}`}>
            {publicEmail}
          </a>
          .
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/" className="btn btn-white">
            Back to home
          </Link>
          <Link href="/services/" className="btn btn-ghost">
            Explore our services
          </Link>
          <Link href="/contact/" className="btn btn-blue" data-cta="not_found_contact">
            Contact QNVO Technologies
          </Link>
        </div>
      </Container>
    </section>
  );
}
