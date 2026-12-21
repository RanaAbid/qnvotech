"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServicesFilmBackdrop } from "@/components/ServicesFilmBackdrop";
import {
  FILM_CHAPTERS,
  ServicesFilmPlayer,
  formatFilmTime,
  type ServicesFilmPlayerHandle,
} from "@/components/ServicesFilmPlayer";
import { Container } from "@/components/ui";

export type WatchChapter = {
  label: string;
  time: number;
  lines: string[];
};

export function WatchFilm({ chapters }: { chapters: WatchChapter[] }) {
  const playerRef = useRef<ServicesFilmPlayerHandle>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  function jumpTo(index: number) {
    playerRef.current?.playChapter(index);
    setActiveChapter(index);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("watch-player")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  }

  return (
    <div className="watch-film">
      <section className="services-film watch-stage" aria-labelledby="watch-title">
        <ServicesFilmBackdrop />
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services film", path: "/watch/" },
            ]}
          />
          <div className="watch-stage-head">
            <div>
              <h1 id="watch-title" className="watch-stage-title">
                Watch the QNVO services film
              </h1>
              <p className="watch-stage-lede">
                Fifty-five seconds on the service tracks, the products QNVO builds, and the written scope that comes
                before code. The film starts only when you press play.
              </p>
            </div>
            <p className="watch-stage-meta">
              <span>0:55</span>
              <span>Captions on</span>
            </p>
          </div>
          <div id="watch-player" className="watch-stage-player">
            <ServicesFilmPlayer ref={playerRef} posterPriority onChapterChange={setActiveChapter} />
          </div>
        </Container>
      </section>

      <section className="watch-script" aria-labelledby="watch-script-title">
        <Container className="watch-script-layout">
          <div className="watch-script-index">
            <h2 id="watch-script-title">On-screen text</h2>
            <p>
              These lines follow the film in order. They describe what appears on screen. They are not a client list, a
              quote, or a ranking promise.
            </p>
            <ol className="watch-script-jumps">
              {FILM_CHAPTERS.map((chapter, index) => (
                <li key={chapter.label}>
                  <button
                    type="button"
                    className={index === activeChapter ? "is-active" : undefined}
                    onClick={() => jumpTo(index)}
                  >
                    <span>{chapter.label}</span>
                    <span>{formatFilmTime(chapter.time)}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="watch-script-body">
            {chapters.map((chapter, index) => (
              <article key={chapter.label} className="watch-script-group">
                <h3>
                  <button type="button" onClick={() => jumpTo(index)}>
                    <span>{formatFilmTime(chapter.time)}</span>
                    {chapter.label}
                  </button>
                </h3>
                <ul>
                  {chapter.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
            <p className="watch-note">
              The live service catalog is on the{" "}
              <Link href="/services/" className="font-semibold text-blue underline decoration-blue/40 underline-offset-[0.18em]">
                services page
              </Link>
              . QNVO Technologies offers services worldwide. Fees and timelines belong in a written agreement. Write to{" "}
              <a href="mailto:info@qnvotech.com">info@qnvotech.com</a>.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
