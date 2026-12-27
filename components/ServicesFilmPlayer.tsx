"use client";

import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import { trackWatchVideoEvent } from "@/lib/track-video";

const FILM_SRC = "/videos/qnvo-services-film.mp4";
const FILM_CAPTIONS = "/videos/qnvo-services-film.vtt";
const POSTER_WEBP = "/images/qnvo-services-film.webp";
const POSTER_JPG = "/images/qnvo-services-film.jpg";

export const FILM_CHAPTERS = [
  { label: "Opening", time: 0 },
  { label: "Service tracks", time: 9.4 },
  { label: "One team", time: 15.1 },
  { label: "Products", time: 25.6 },
  { label: "Written scope", time: 31.8 },
  { label: "Close", time: 50.2 },
] as const;

export type ServicesFilmPlayerHandle = {
  playChapter: (index: number) => void;
};

export function formatFilmTime(seconds: number) {
  const whole = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function chapterIndexAt(time: number) {
  let index = 0;
  for (let i = 0; i < FILM_CHAPTERS.length; i += 1) {
    if (time >= FILM_CHAPTERS[i].time) index = i;
  }
  return index;
}

export const ServicesFilmPlayer = forwardRef<
  ServicesFilmPlayerHandle,
  {
    posterPriority?: boolean;
    onChapterChange?: (index: number) => void;
  }
>(function ServicesFilmPlayer({ posterPriority = false, onChapterChange }, ref) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const labelId = useId();
  const chapterRef = useRef(0);
  const [started, setStarted] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  function markChapter(index: number) {
    chapterRef.current = index;
    setActiveChapter(index);
    onChapterChange?.(index);
  }

  function playAt(seconds: number, chapterIndex: number) {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    markChapter(chapterIndex);

    const run = () => {
      if (seconds > 0) {
        try {
          video.currentTime = seconds;
        } catch {
          /* Seek can fail before the browser has a range. Playback still starts. */
        }
      }
      void video.play().catch(() => undefined);
    };

    if (video.readyState >= 1) {
      run();
      return;
    }

    video.addEventListener("loadedmetadata", run, { once: true });
    video.load();
  }

  useImperativeHandle(ref, () => ({
    playChapter(index: number) {
      const chapter = FILM_CHAPTERS[index];
      if (!chapter) return;
      playAt(chapter.time, index);
    },
  }));

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !started) return;

    const onTime = () => {
      const index = chapterIndexAt(video.currentTime);
      if (index === chapterRef.current) return;
      chapterRef.current = index;
      setActiveChapter(index);
      onChapterChange?.(index);
    };

    video.addEventListener("timeupdate", onTime);
    return () => video.removeEventListener("timeupdate", onTime);
  }, [started, onChapterChange]);

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("t");
    const seconds = raw ? Number(raw) : Number.NaN;
    const video = videoRef.current;
    if (!video || !Number.isFinite(seconds) || seconds <= 0) return;
    const seek = () => {
      try {
        video.currentTime = seconds;
      } catch {
        /* Seek can fail before metadata is ready. */
      }
    };
    if (video.readyState >= 1) seek();
    else video.addEventListener("loadedmetadata", seek, { once: true });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => trackWatchVideoEvent("video_play");
    const onEnded = () => trackWatchVideoEvent("video_complete");
    video.addEventListener("play", onPlay);
    video.addEventListener("ended", onEnded);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("ended", onEnded);
    };
  }, []);

  return (
    <div className="services-film-player">
      <div className="services-film-frame">
        <video
          ref={videoRef}
          className="services-film-video"
          controls={started}
          playsInline
          preload="none"
          poster={posterPriority || started ? POSTER_JPG : undefined}
          aria-labelledby={labelId}
        >
          <source src={FILM_SRC} type="video/mp4" />
          <track kind="captions" src={FILM_CAPTIONS} srcLang="en" label="On-screen text" />
        </video>
        {started ? null : (
          <button
            type="button"
            className="services-film-launch"
            onClick={() => playAt(0, 0)}
            aria-labelledby={labelId}
          >
            <picture>
              <source srcSet={POSTER_WEBP} type="image/webp" />
              <img
                src={POSTER_JPG}
                alt="QNVO Technologies services film poster"
                width={1280}
                height={720}
                decoding="async"
                loading={posterPriority ? "eager" : "lazy"}
                fetchPriority={posterPriority ? "high" : "low"}
              />
            </picture>
            <span className="services-film-launch-shade" aria-hidden="true" />
            <span className="services-film-play" aria-hidden="true">
              <span className="services-film-play-ring" />
              <span className="services-film-play-core">
                <svg viewBox="0 0 24 24" width="28" height="28" focusable="false">
                  <path d="M9 7.2v9.6L17.2 12 9 7.2Z" fill="currentColor" />
                </svg>
              </span>
            </span>
            <span className="services-film-launch-meta">
              <span>Play the film</span>
              <span>0:55</span>
            </span>
          </button>
        )}
      </div>
      <p id={labelId} className="sr-only">
        Play the QNVO Technologies services film, 55 seconds. On-screen text covers service tracks, products, and written
        scope.
      </p>
      <div className="services-film-chapters" role="group" aria-label="Film chapters">
        {FILM_CHAPTERS.map((chapter, index) => (
          <button
            key={chapter.label}
            type="button"
            className={index === activeChapter && started ? "is-active" : undefined}
            aria-label={`${chapter.label}, ${formatFilmTime(chapter.time)}`}
            aria-current={index === activeChapter && started ? "true" : undefined}
            onClick={() => playAt(chapter.time, index)}
          >
            <span>{chapter.label}</span>
            <span className="services-film-chapter-time">{formatFilmTime(chapter.time)}</span>
          </button>
        ))}
      </div>
      <noscript>
        <p className="services-film-noscript">
          <a href={FILM_SRC}>Download the QNVO services film</a>
        </p>
      </noscript>
    </div>
  );
});
