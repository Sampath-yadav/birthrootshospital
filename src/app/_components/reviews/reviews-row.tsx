"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Stars } from "~/app/_components/reviews/stars";
import { GOOGLE, REVIEWS, type Review } from "~/config/reviews";
import { cn } from "~/lib/utils";

const AUTOPLAY_MS = 6000;
/** A drag shorter than this is a tap, not a swipe. */
const SWIPE_PX = 40;

/**
 * Three copies of the reviews, so the row can always show a card on each side
 * and can carry on past either end. The position is silently recentred on the
 * middle copy once a slide that left it has finished moving.
 */
const SLIDES = [0, 1, 2].flatMap((copy) =>
  REVIEWS.map((review) => ({ key: `${copy}-${review.id}`, review })),
);

/**
 * White speech bubble inside an offset charcoal outline, with the oversized
 * quote marks of the reference. No patient photo, no logo.
 * The blush patches mask the outline where the reference leaves it open.
 */
function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="relative w-full pt-8">
      {/* Charcoal bubble outline, offset behind the white card */}
      <span
        aria-hidden
        className="absolute inset-x-[-14px] top-[14px] bottom-[-18px] rounded-[38px] border-[2.5px] border-[#414141]"
      />
      {/* Gap in the outline, as in the reference */}
      <span
        aria-hidden
        className="bg-brand-tint-1 absolute top-[34%] right-[-22px] h-[88px] w-[18px]"
      />
      {/* Charcoal bubble pointer; the blush fill hides the outline behind it */}
      <span
        aria-hidden
        className="bg-brand-tint-1 absolute bottom-[-18px] left-[46px] size-6 translate-y-1/2 rotate-45 border-r-[2.5px] border-b-[2.5px] border-[#414141]"
      />

      {/* Opening quote, sitting in the gap at the top of the outline */}
      <span
        aria-hidden
        className="bg-brand-tint-1 font-display absolute top-0 left-[26%] px-4 text-[86px] leading-[0.75] font-extrabold text-[#414141] select-none"
      >
        &rdquo;
      </span>

      <div className="relative flex min-h-[250px] flex-col rounded-[30px] bg-white px-6 py-6 shadow-[0_22px_50px_-28px_rgba(65,65,65,0.55)] sm:px-9 sm:py-8">
        <div className="flex items-start justify-between gap-3">
          {/* Never default a missing rating to five stars. */}
          {review.rating === null ? (
            <span />
          ) : (
            <Stars
              value={review.rating}
              label={`${review.rating} out of 5 stars`}
            />
          )}
          <span className="bg-brand-tint-2 ml-auto rounded-full px-3 py-1 text-[0.7rem] font-bold text-[#F43878]">
            {review.topic}
          </span>
        </div>

        <p className="mt-3 text-[15.5px] leading-[1.62] text-[#414141] sm:text-[17px]">
          {review.text}
        </p>

        {review.truncated && (
          <a
            href={GOOGLE.url}
            target="_blank"
            rel="noopener"
            className="mt-2.5 self-start text-[0.85rem] font-bold text-[#F43878] underline underline-offset-4"
          >
            Read on Google
          </a>
        )}

        <div className="mt-auto pt-6">
          <span className="block text-[0.98rem] font-bold text-[#2B9FE0]">
            - {review.name}
          </span>
          <span className="text-charcoal block text-[0.78rem]">
            Google review
          </span>
        </div>

        {/* Closing quote */}
        <span
          aria-hidden
          className="font-display absolute right-5 bottom-3 text-[78px] leading-[0.7] font-extrabold text-[#F43878] select-none"
        >
          &rdquo;
        </span>

        {/* White bubble pointer, over the charcoal one */}
        <span
          aria-hidden
          className="absolute bottom-0 left-[58px] size-5 translate-y-1/2 rotate-45 bg-white"
        />
      </div>
    </div>
  );
}

/**
 * One review centred at a time, with the neighbours showing faded at the edges.
 * Autoplay stops on hover, on focus within, on touch and with the Pause button,
 * and never starts when the visitor asked for reduced motion.
 */
export function ReviewsRow() {
  const count = REVIEWS.length;
  /** Slot in the tripled row. The middle copy starts at `count`. */
  const [pos, setPos] = useState(count);
  const [animate, setAnimate] = useState(true);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const active = ((pos % count) + count) % count;
  const paused = stopped || hovered;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback((dir: 1 | -1) => setPos((p) => p + dir), []);

  /** Jump to a review the short way round rather than sweeping past the rest. */
  const goTo = useCallback(
    (target: number) => {
      const half = Math.floor(count / 2);
      const delta = ((target - active + count + half) % count) - half;
      setPos((p) => p + delta);
    },
    [active, count],
  );

  useEffect(() => {
    if (paused || reduced) return;
    const id = setInterval(() => setPos((p) => p + 1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, reduced]);

  // Put the transition back one paint after a recentre.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setAnimate(true)),
    );
    return () => cancelAnimationFrame(id);
  }, [animate]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Patient reviews"
      className="relative [--slide-w:100vw] md:[--slide-w:min(860px,74vw)]"
    >
      {/* Oversized background quote mark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <span className="font-display absolute right-[5%] bottom-0 hidden translate-y-[22%] text-[clamp(190px,24vw,360px)] leading-none font-extrabold text-[#F43878]/10 select-none md:block">
          &rdquo;
        </span>
      </div>

      <div
        className="overflow-hidden"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={() => setHovered(false)}
        onTouchStart={(e) => {
          setStopped(true);
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchStartX.current;
          const end = e.changedTouches[0]?.clientX;
          touchStartX.current = null;
          if (start == null || end == null) return;
          const dx = end - start;
          if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1);
        }}
      >
        <div
          onTransitionEnd={() => {
            if (pos < count || pos >= 2 * count) {
              setAnimate(false);
              setPos(count + active);
            }
          }}
          className={cn(
            "flex",
            animate &&
              !reduced &&
              "transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
          )}
          style={{
            transform: `translateX(calc(50% - var(--slide-w) / 2 - ${pos} * var(--slide-w)))`,
          }}
        >
          {SLIDES.map((slide, slot) => (
            <div
              key={slide.key}
              aria-hidden={slot !== pos}
              inert={slot !== pos}
              className={cn(
                "w-[var(--slide-w)] shrink-0 px-5 pb-6 md:px-8",
                "transition-all duration-500",
                slot === pos
                  ? "opacity-100"
                  : "opacity-35 md:scale-[0.93] md:opacity-45",
              )}
            >
              <ReviewCard review={slide.review} />
            </div>
          ))}
        </div>
      </div>

      {/* Fixed tagline: only the cards above it move. */}
      <div className="relative mx-auto mt-8 flex w-[min(100%,calc(var(--slide-w)+104px))] flex-col items-center px-5 md:items-start md:px-10">
        <p className="font-display text-[clamp(1.5rem,4.2vw,2.6rem)] leading-[1.06] tracking-[-0.01em] text-[#414141] uppercase">
          <span className="font-medium">Their </span>
          <span className="font-extrabold">Journey.</span>
          <br />
          <span className="font-medium">Our </span>
          <span className="font-extrabold">Pride.</span>
        </p>
        <span
          aria-hidden
          className="mt-3 flex h-[4px] w-[190px] overflow-hidden rounded-full"
        >
          <span className="flex-1 bg-[#F43878]" />
          <span className="flex-1 bg-[#2B9FE0]" />
        </span>
      </div>

      {/* Arrows sit beside the card on desktop and with the dots on mobile. */}
      <div className="mt-7 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous review"
          className="mr-2 grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#F43878] shadow-[0_10px_26px_-8px_rgba(244,56,120,0.65)] md:absolute md:top-[44%] md:left-[calc(50%-var(--slide-w)/2-40px)] md:mr-0 md:size-11 md:-translate-y-1/2"
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>

        {REVIEWS.map((review, i) => (
          <button
            key={review.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to review ${i + 1} of ${count}`}
            aria-current={i === active}
            className={cn(
              "size-2.5 rounded-full transition-colors",
              i === active
                ? "bg-[#F43878]"
                : "bg-[#414141]/20 hover:bg-[#F43878]/50",
            )}
          />
        ))}

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next review"
          className="ml-2 grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#F43878] shadow-[0_10px_26px_-8px_rgba(244,56,120,0.65)] md:absolute md:top-[44%] md:right-[calc(50%-var(--slide-w)/2-40px)] md:ml-0 md:size-11 md:-translate-y-1/2"
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>

        {!reduced && (
          <button
            type="button"
            onClick={() => setStopped((s) => !s)}
            aria-pressed={stopped}
            aria-label={stopped ? "Play reviews" : "Pause reviews"}
            className="ml-3 grid size-8 place-items-center rounded-full text-[#414141]/70 hover:text-[#F43878]"
          >
            {stopped ? (
              <Play className="size-4" aria-hidden />
            ) : (
              <Pause className="size-4" aria-hidden />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
