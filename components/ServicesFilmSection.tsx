import Link from "next/link";
import { ServicesFilmBackdrop } from "@/components/ServicesFilmBackdrop";
import { ServicesFilmPlayer } from "@/components/ServicesFilmPlayer";
import { Container } from "@/components/ui";
import "@/app/services-film.css";

export function ServicesFilmSection({
  posterPriority = false,
  headingId = "services-film-heading",
}: {
  posterPriority?: boolean;
  headingId?: string;
}) {
  return (
    <section className="services-film" id="services-film" aria-labelledby={headingId}>
      <ServicesFilmBackdrop />
      <Container className="services-film-layout">
        <div className="services-film-copy">
          <p className="services-film-kicker">55-second film</p>
          <h2 id={headingId} className="services-film-title">
            Clear scope is rare.
          </h2>
          <p className="services-film-lede">
            Watch the QNVO services film: five tracks, the products QNVO builds, and the written scope that comes before
            code. Press play — the film starts only when you choose it.
          </p>
          <p className="services-film-links">
            <Link href="/watch/">Open the film page</Link>
            <Link href="/services/">Browse the service catalog</Link>
          </p>
        </div>
        <ServicesFilmPlayer posterPriority={posterPriority} />
      </Container>
    </section>
  );
}
