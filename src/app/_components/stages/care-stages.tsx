"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

import { STAGE_RISE, STAGES, type Stage } from "~/config/stages";
import { cn } from "~/lib/utils";

/** Height of the band the journey line is drawn in, and the line's baseline. */
const LINE_BOX = 150;
const LINE_BASE = 86;
/** The tallest illustration; the row reserves this much room for every stage. */
const TALLEST = 528;
/** Uniform circular backdrop behind every illustration (all six share one size,
 * so the row reads as a consistent string of frames rather than six different
 * ones sized to each character's own art). */
const CIRCLE = "size-[132px] sm:size-[150px] lg:size-[164px] xl:size-[188px]";
const CIRCLE_PX = { base: 132, sm: 150, lg: 164, xl: 188 };

/** A smooth curve through the six milestone points, run out past both edges. */
function journeyPath() {
  const pts = STAGE_RISE.map((rise, i) => ({
    x: ((i + 0.5) / 6) * 1200,
    y: LINE_BASE + rise,
  }));
  const all = [
    { x: -60, y: (pts[0]?.y ?? LINE_BASE) + 16 },
    ...pts,
    { x: 1260, y: (pts[5]?.y ?? LINE_BASE) - 18 },
  ];
  let d = `M${all[0]!.x} ${all[0]!.y}`;
  for (let i = 1; i < all.length; i++) {
    const a = all[i - 1]!;
    const b = all[i]!;
    const mx = (a.x + b.x) / 2;
    d += ` C${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
  }
  return d;
}

function StageIcon({
  src,
  className,
  active,
}: {
  src: string;
  className?: string;
  active?: boolean;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "block transition-colors duration-300",
        active ? "bg-white" : "bg-[#F45B91]",
        className,
      )}
      style={{
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}

/** The timeline node: a small dot that grows and gains a pulsing halo once
 * its stage is the active one. */
function Milestone({
  active,
  reduced,
  className,
}: {
  active: boolean;
  reduced: boolean | null;
  className?: string;
}) {
  return (
    <span className={cn("relative grid place-items-center", className)}>
      {active && !reduced && (
        <span
          aria-hidden
          className="absolute size-3.5 animate-ping rounded-full bg-[#F45B91]/60"
        />
      )}
      <span
        aria-hidden
        className={cn(
          "relative block rounded-full bg-[#F45B91] ring-4 ring-[#FFFCFD] transition-all duration-300",
          active ? "size-5 shadow-[0_0_0_5px_rgba(244,91,145,0.22)]" : "size-3.5",
        )}
      />
    </span>
  );
}

/** The circular frame every illustration sits inside: a soft white-to-blush
 * disc, a white border, and a pink glow that strengthens when active. */
function StageCircle({ active }: { active: boolean }) {
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 rounded-full bg-[#F45B91] blur-2xl transition-opacity duration-500",
          active ? "opacity-25" : "opacity-0",
        )}
      />
      <span
        aria-hidden
        className={cn(
          CIRCLE,
          "absolute inset-0 m-auto rounded-full bg-gradient-to-b from-white to-[#FCE4ED] ring-[3px] transition-all duration-500",
          active
            ? "ring-white shadow-[0_18px_42px_-10px_rgba(244,91,145,0.55)]"
            : "ring-white/90 shadow-[0_10px_26px_-12px_rgba(244,91,145,0.3)]",
        )}
      />
    </>
  );
}

function StagePill({ stage, active }: { stage: Stage; active: boolean }) {
  return (
    <h3 className="font-display mt-3 text-[1.02rem] font-extrabold sm:text-[1.1rem]">
      <span
        className={cn(
          "inline-block rounded-full transition-all duration-300",
          active
            ? "scale-[1.04] bg-gradient-to-r from-[#F45B91] to-[#C8195C] px-4 py-1 text-white shadow-[0_10px_24px_-8px_rgba(200,25,92,0.55)]"
            : "px-0 py-0 text-[#3B1D2C]",
        )}
      >
        {stage.label}
      </span>
    </h3>
  );
}

function Caption({ stage, className }: { stage: Stage; className?: string }) {
  return (
    <p
      className={cn(
        "mt-1.5 max-w-[22ch] text-[0.92rem] leading-snug text-[#77717A]",
        className,
      )}
    >
      {stage.blurb}
    </p>
  );
}

/** A short dashed arrow drawn between two illustrations; purely decorative. */
function JourneyArrow({ reduced }: { reduced: boolean | null }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 16"
      className="h-4 w-10 text-[#F45B91]/55"
    >
      <path
        d="M1 8h30"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="1.6 5"
        className={!reduced ? "journey-arrow" : undefined}
      />
      <path
        d="M26 2.5 34 8l-8 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * The Birth Roots journey: one illustrated mother carried through six stages.
 *
 * Desktop draws the stages along a curved pink line — the same STAGE_RISE
 * numbers position each column and bend the line, so the milestone dots always
 * sit on it. Below `lg` the stages become a vertical timeline, centred and
 * alternating from `md` up. Hovering, focusing, or tapping any stage (on
 * either layout) makes it the active one: its illustration and circular
 * backdrop grow and glow, its node and icon brighten, and its title gets a
 * pink gradient pill — the rest stay visible but quieter.
 */
export function CareStages() {
  const reduced = useReducedMotion();
  const path = journeyPath();
  const [active, setActive] = useState(0);

  const rise = (i: number) => STAGE_RISE[i] ?? 0;
  // The initial state never depends on `reduced`, so the server and client
  // render the same markup; reduced motion just removes the travel time.
  const enter = (i: number) => ({
    initial: { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -12% 0px" },
    transition: {
      duration: reduced ? 0 : 0.6,
      delay: reduced ? 0 : i * 0.09,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });

  const select = (i: number) => () => setActive(i);

  return (
    <section
      aria-labelledby="stages-title"
      className="relative isolate overflow-hidden bg-white pt-14 pb-10 sm:pt-20 sm:pb-14"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/Theams/birthroots-journey-theme.png')] bg-cover bg-center bg-no-repeat"
      />

      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-4 text-[0.66rem] font-bold tracking-[0.22em] text-[#F45B91] uppercase sm:text-[0.72rem] sm:tracking-[0.3em]">
            <span
              aria-hidden
              className="hidden h-px w-10 bg-[#F45B91]/40 sm:block sm:w-16"
            />
            <span className="whitespace-nowrap">The Birthroots Journey</span>
            <span
              aria-hidden
              className="hidden h-px w-10 bg-[#F45B91]/40 sm:block sm:w-16"
            />
          </p>
          <h2
            id="stages-title"
            className="font-display mt-4 text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight font-extrabold text-balance text-[#3B1D2C]"
          >
            Care for every stage of your journey
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] text-balance text-[#77717A] sm:text-lg">
            From the first hope of a baby to the first feed, one team walks
            beside you.
          </p>
        </div>

        {/* ---------------- Desktop: the curved journey ---------------- */}
        <div
          className="relative mx-auto mt-9 hidden max-w-[1320px] [--k:0.4] lg:block xl:[--k:0.45]"
          style={{ ["--illu-h" as string]: `calc(${TALLEST}px * var(--k))` }}
        >
          <svg
            aria-hidden
            viewBox={`0 0 1200 ${LINE_BOX}`}
            preserveAspectRatio="none"
            className="absolute inset-x-0"
            style={{
              top: `calc(var(--illu-h) - ${LINE_BASE}px)`,
              height: LINE_BOX,
            }}
          >
            <motion.path
              d={path}
              fill="none"
              stroke="#F45B91"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{
                duration: reduced ? 0 : 1.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </svg>

          <ol className="relative grid grid-cols-6">
            {STAGES.map((stage, i) => {
              const isActive = active === i;
              return (
                <motion.li
                  key={stage.id}
                  {...enter(i)}
                  className="relative"
                  style={{ translate: `0 ${rise(i)}px` }}
                >
                  <button
                    type="button"
                    onMouseEnter={select(i)}
                    onFocus={select(i)}
                    onClick={select(i)}
                    aria-pressed={isActive}
                    aria-label={`${stage.label}: ${stage.blurb}`}
                    className="group flex w-full cursor-pointer flex-col items-center border-0 bg-transparent p-0 text-center"
                  >
                    <span
                      className="relative flex items-end justify-center"
                      style={{ height: "var(--illu-h)" }}
                    >
                      <StageCircle active={isActive} />
                      <motion.span
                        animate={{ scale: isActive ? 1.07 : 1 }}
                        transition={{
                          duration: reduced ? 0 : 0.45,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="relative"
                      >
                        <Image
                          src={stage.art}
                          alt={stage.alt}
                          width={stage.w}
                          height={stage.h}
                          sizes="220px"
                          className="h-auto w-auto"
                          style={{
                            width: `calc(${stage.w}px * var(--k))`,
                            height: `calc(${stage.h}px * var(--k))`,
                          }}
                        />
                      </motion.span>
                    </span>

                    {i < STAGES.length - 1 && (
                      <span
                        aria-hidden
                        className="pointer-events-none absolute top-0 left-full z-10 hidden -translate-x-1/2 xl:block"
                        style={{
                          top: `calc(var(--illu-h) - ${CIRCLE_PX.xl / 2}px)`,
                        }}
                      >
                        <JourneyArrow reduced={reduced} />
                      </span>
                    )}

                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                      transition={{
                        duration: reduced ? 0 : 0.45,
                        delay: reduced ? 0 : 0.5 + i * 0.09,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="-mt-[7px]"
                    >
                      <Milestone active={isActive} reduced={reduced} />
                    </motion.span>

                    <span
                      className={cn(
                        "mt-5 grid size-14 place-items-center rounded-full ring-2 transition-all duration-300 xl:size-16",
                        isActive
                          ? "scale-110 bg-gradient-to-br from-[#F45B91] to-[#C8195C] ring-white shadow-[0_12px_26px_-8px_rgba(200,25,92,0.6)]"
                          : "bg-white ring-[#F45B91]/40 shadow-[0_6px_18px_-10px_rgba(244,91,145,0.4)]",
                      )}
                    >
                      <StageIcon
                        src={stage.icon}
                        active={isActive}
                        className="size-7 xl:size-8"
                      />
                    </span>
                    <StagePill stage={stage} active={isActive} />
                    <Caption stage={stage} className="mx-auto" />
                  </button>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* ---------------- Mobile and tablet: vertical timeline ---------------- */}
        <ol className="relative mx-auto mt-10 max-w-[560px] [--k:0.3] sm:[--k:0.36] md:max-w-[780px] md:[--k:0.38] lg:hidden">
          <span
            aria-hidden
            className="absolute top-4 bottom-6 left-[27px] w-0.5 bg-gradient-to-b from-[#F45B91]/15 via-[#F45B91]/45 to-[#F45B91]/10 md:left-1/2 md:-translate-x-1/2"
          />

          {STAGES.map((stage, i) => {
            const flip = i % 2 === 1;
            const isActive = active === i;
            return (
              <motion.li
                key={stage.id}
                {...enter(i)}
                className="relative pb-9 md:pb-12"
              >
                <button
                  type="button"
                  onClick={select(i)}
                  onFocus={select(i)}
                  aria-pressed={isActive}
                  aria-label={`${stage.label}: ${stage.blurb}`}
                  className="grid w-full cursor-pointer grid-cols-[56px_1fr] items-start gap-x-3 border-0 bg-transparent p-0 text-left md:grid-cols-[1fr_72px_1fr] md:gap-x-5"
                >
                  <span className="flex flex-col items-center pt-2 md:col-start-2 md:row-start-1">
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                      transition={{
                        duration: reduced ? 0 : 0.4,
                        delay: reduced ? 0 : 0.15 + i * 0.07,
                      }}
                    >
                      <Milestone active={isActive} reduced={reduced} />
                    </motion.span>
                    <span
                      className={cn(
                        "mt-3 grid size-12 place-items-center rounded-full ring-2 transition-all duration-300 sm:size-14",
                        isActive
                          ? "scale-110 bg-gradient-to-br from-[#F45B91] to-[#C8195C] ring-white shadow-[0_12px_26px_-8px_rgba(200,25,92,0.6)]"
                          : "bg-white ring-[#F45B91]/40 shadow-[0_6px_18px_-10px_rgba(244,91,145,0.4)]",
                      )}
                    >
                      <StageIcon
                        src={stage.icon}
                        active={isActive}
                        className="size-6 sm:size-7"
                      />
                    </span>
                  </span>

                  <span
                    className={cn(
                      "flex flex-col md:row-start-1",
                      flip
                        ? "md:col-start-3 md:items-start md:text-left"
                        : "md:col-start-1 md:items-end md:text-right",
                    )}
                  >
                    <span className="relative inline-grid place-items-center">
                      <StageCircle active={isActive} />
                      <motion.span
                        animate={{ scale: isActive ? 1.06 : 1 }}
                        transition={{
                          duration: reduced ? 0 : 0.4,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="relative"
                      >
                        <Image
                          src={stage.art}
                          alt={stage.alt}
                          width={stage.w}
                          height={stage.h}
                          sizes="(max-width: 767px) 150px, 200px"
                          className="h-auto w-auto"
                          style={{
                            width: `calc(${stage.w}px * var(--k))`,
                            height: `calc(${stage.h}px * var(--k))`,
                          }}
                        />
                      </motion.span>
                    </span>
                    <StagePill stage={stage} active={isActive} />
                    <Caption
                      stage={stage}
                      className={flip ? "md:mr-auto" : "md:ml-auto"}
                    />
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
