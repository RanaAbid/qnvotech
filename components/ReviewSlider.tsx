"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { initialsFor, type ClientReview } from "@/content/reviews";

function StarRow({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="review-stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.min(1, Math.max(0, rating - index));
        const state = fill >= 0.999 ? "is-filled" : fill > 0.05 ? "is-partial" : "";
        return (
          <span key={index} className={`review-stars__slot ${state}`.trim()}>
            <svg className="review-stars__icon review-stars__icon--empty" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
              <path
                fill="currentColor"
                d="M10 1.5l2.35 4.76 5.25.76-3.8 3.7.9 5.24L10 13.77l-4.7 2.49.9-5.24-3.8-3.7 5.25-.76L10 1.5z"
              />
            </svg>
            {fill > 0.05 ? (
              <span className="review-stars__fill" style={{ width: `${fill * 100}%` }}>
                <svg className="review-stars__icon review-stars__icon--full" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
                  <path
                    fill="currentColor"
                    d="M10 1.5l2.35 4.76 5.25.76-3.8 3.7.9 5.24L10 13.77l-4.7 2.49.9-5.24-3.8-3.7 5.25-.76L10 1.5z"
                  />
                </svg>
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}

function ReviewAvatar({ review }: { review: ClientReview }) {
  const initials = initialsFor(review.authorName);
  if (review.avatarSrc) {
    return (
      <div className="review-card__avatar review-card__avatar--photo">
        <Image
          src={review.avatarSrc}
          alt={`${review.authorName} profile photo`}
          width={100}
          height={100}
          className="review-card__avatar-img"
          sizes="100px"
          unoptimized
        />
      </div>
    );
  }
  return (
    <div className="review-card__avatar" aria-hidden="true">
      <span>{initials}</span>
    </div>
  );
}

function ReviewSlide({ review, active }: { review: ClientReview; active: boolean }) {
  return (
    <article
      className={`review-card review-slide${active ? " is-active" : ""}`}
      aria-hidden={!active}
      {...(!active ? { inert: true } : {})}
    >
      <div className="review-card__glow" aria-hidden="true" />
      <div className="review-slide__shine" aria-hidden="true" />
      <header className="review-card__head">
        <ReviewAvatar review={review} />
        <div className="review-card__meta">
          <p className="review-card__name">{review.authorName}</p>
          <p className="review-card__place">{review.authorCountry}</p>
        </div>
        <div className="review-card__rating">
          <StarRow rating={review.rating} label={`${review.rating} out of 5 stars`} />
          <span className="review-card__rating-text">{review.rating.toFixed(review.rating % 1 ? 1 : 0)} / 5</span>
        </div>
      </header>

      {review.projectTitle ? <h3 className="review-card__project">{review.projectTitle}</h3> : null}

      <blockquote
        className="review-card__quote"
        {...(review.id === "f4-peargentinocn" ? { lang: "pt" } : {})}
        {...(review.id === "f5-andreaswalsdorf" ? { lang: "de" } : {})}
      >
        <p>“{review.body}”</p>
      </blockquote>

      <footer className="review-card__foot">
        <p className="review-card__when">
          <span className="review-card__source">{review.sourceLabel}</span>
          <span aria-hidden="true"> · </span>
          <time dateTime={review.datePublished}>{review.postedLabel}</time>
          {review.duration ? (
            <>
              <span aria-hidden="true"> · </span>
              <span>{review.duration}</span>
            </>
          ) : null}
        </p>
        {review.note ? <p className="review-card__note">{review.note}</p> : null}
        {review.skills?.length ? (
          <ul className="review-card__skills" aria-label="Skills named on the review">
            {review.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        ) : null}
      </footer>
    </article>
  );
}

const AUTO_MS = 5600;

export function ReviewSlider({ items }: { items: ClientReview[] }) {
  const labelId = useId();
  const statusId = useId();
  const touchX = useRef<number | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [stageMin, setStageMin] = useState(0);
  const count = items.length;
  const current = items[index];

  const go = useCallback(
    (next: number) => {
      if (!count) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setPaused(true);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduced || count < 2) return;
    const id = window.setInterval(() => go(index + 1), AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, reduced, count, go, index]);

  useEffect(() => {
    function measureMaxHeight() {
      const heights = itemRefs.current
        .map((node) => (node ? Math.ceil(node.getBoundingClientRect().height) : 0))
        .filter((value) => value > 0);
      if (!heights.length) return;
      const max = Math.max(...heights);
      setStageMin((prev) => (prev === max ? prev : max));
    }

    measureMaxHeight();
    const onResize = () => measureMaxHeight();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [items, reduced]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "Home") {
      event.preventDefault();
      go(0);
    } else if (event.key === "End") {
      event.preventDefault();
      go(count - 1);
    }
  }

  function onTouchStart(event: TouchEvent) {
    touchX.current = event.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(event: TouchEvent) {
    if (touchX.current == null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchX.current;
    const delta = endX - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta > 0) prev();
    else next();
  }

  if (!count || !current) return null;

  return (
    <div
      className={`review-slider${reduced ? " is-reduced" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      aria-describedby={statusId}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <p id={labelId} className="sr-only">
        Client review carousel. {count} reviews. Use previous and next buttons, or left and right arrow keys when the carousel is focused.
      </p>

      <div className="review-slider__stage">
        <div
          className="review-slider__viewport"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          style={stageMin ? { minHeight: stageMin } : undefined}
        >
          <div className="review-slider__track" style={{ ["--slide-i" as string]: index, minHeight: stageMin || undefined }}>
            {items.map((review, i) => {
              const offset = i - index;
              let wrapped = offset;
              if (Math.abs(offset) > count / 2) {
                wrapped = offset - Math.sign(offset) * count;
              }
              const abs = Math.abs(wrapped);
              const side = wrapped === 0 ? "center" : wrapped < 0 ? "left" : "right";
              const hidden = abs > 2;
              const active = i === index;
              return (
                <div
                  key={review.id}
                  ref={(node) => {
                    itemRefs.current[i] = node;
                  }}
                  className={`review-slider__item is-${side}${hidden ? " is-far" : ""}`}
                  style={{
                    ["--off" as string]: wrapped,
                    ["--abs" as string]: abs,
                    zIndex: count - abs,
                    visibility: hidden ? "hidden" : "visible",
                  }}
                  data-active={active ? "true" : "false"}
                >
                  <ReviewSlide review={review} active={active} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="review-slider__controls">
          <button type="button" className="review-slider__nav" onClick={prev} aria-label="Previous review">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
              <path fill="currentColor" d="M15.4 4.6 8 12l7.4 7.4 1.4-1.4L10.8 12l6-6z" />
            </svg>
          </button>

          <div className="review-slider__dots" role="group" aria-label="Choose a review">
            {items.map((review, i) => (
              <button
                key={review.id}
                type="button"
                aria-current={i === index ? "true" : undefined}
                aria-label={`Review ${i + 1} of ${count}: ${review.authorName}`}
                className={`review-slider__dot${i === index ? " is-active" : ""}`}
                onClick={() => go(i)}
              />
            ))}
          </div>

          <button type="button" className="review-slider__nav" onClick={next} aria-label="Next review">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
              <path fill="currentColor" d="m8.6 4.6-1.4 1.4 6 6-6 6 1.4 1.4L16 12z" />
            </svg>
          </button>

          <button
            type="button"
            className="review-slider__pause"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
            aria-label={paused ? "Play review carousel" : "Pause review carousel"}
          >
            {paused ? "Play" : "Pause"}
          </button>
        </div>

        <div className="review-slider__progress" aria-hidden="true">
          <span
            key={`${index}-${paused}-${reduced}`}
            className={`review-slider__progress-bar${paused || reduced ? " is-paused" : ""}`}
          />
        </div>

        <p id={statusId} className="review-slider__status" aria-live="polite" aria-atomic="true">
          Review {index + 1} of {count}: {current.authorName}, {current.authorCountry}. Rating {current.rating} out of 5.
        </p>
      </div>
    </div>
  );
}
