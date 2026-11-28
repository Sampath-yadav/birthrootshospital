import { type ReactNode } from "react";

/**
 * A single continuous "motherhood journey" visual that runs behind the five
 * Fertility & IVF sections: one flowing line from pregnancy to mother-and-baby
 * bonding, with delicate hearts, leaves and line-art illustrations placed along
 * it. Everything is decorative (aria-hidden, pointer-events-none) and sits below
 * the content cards, which keep their own opaque backgrounds for readability.
 *
 * The line is drawn in a normalised 100×1000 viewBox stretched to the wrapper's
 * full height with preserveAspectRatio="none"; `non-scaling-stroke` keeps it a
 * crisp, smooth S-curve at any page height, so it never looks distorted.
 */

const LINE = "#D96CA0"; // soft rose line for the journey
const ART = "#C77FB0"; // slightly muted line for illustrations

function Heart({ top, left }: { top: string; left: string }) {
  return (
    <svg
      viewBox="0 0 48 44"
      className="absolute w-7 -translate-x-1/2 -translate-y-1/2 sm:w-9"
      style={{ top, left }}
      fill="none"
      aria-hidden
    >
      <path
        d="M24 40S4 28 4 15.5C4 9 8.5 5 14 5c3.2 0 6.3 1.6 8 4.3C23.7 6.6 26.8 5 30 5c5.5 0 10 4 10 10.5C40 28 24 40 24 40Z"
        stroke={LINE}
        strokeWidth="1.6"
      />
    </svg>
  );
}

function Leaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 60" className={className} fill="none" aria-hidden>
      <path d="M4 56C20 40 50 36 76 6" stroke={ART} strokeWidth="1.2" />
      {[14, 26, 38, 50, 62].map((x, i) => (
        <path
          key={x}
          d={`M${x} ${48 - i * 8} q 10 -6 ${16 - i} -16`}
          stroke={ART}
          strokeWidth="1.1"
        />
      ))}
    </svg>
  );
}

/* ---- Five line-art illustrations ---- */

function PregnantMother({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" className={className} fill="none" aria-hidden>
      <g stroke={ART} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="62" cy="26" r="15" />
        <path d="M58 41c-6 6-10 16-10 28 0 18 10 26 10 40" />
        <path d="M58 55c14 0 26 10 26 26S70 108 56 108" />
        <path d="M48 69c-6 2-10 8-10 16 0 10 8 14 8 24" />
        <circle cx="70" cy="80" r="5" />
      </g>
    </svg>
  );
}

function MotherNewborn({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 130" className={className} fill="none" aria-hidden>
      <path
        d="M75 120S14 86 14 44C14 24 28 12 46 16c12 3 22 14 29 28 7-14 17-25 29-28 18-4 32 8 32 28 0 42-61 76-61 76Z"
        stroke={LINE}
        strokeWidth="1.3"
        opacity="0.5"
      />
      <g stroke={ART} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="58" cy="44" r="14" />
        <path d="M44 56c-8 6-13 16-13 28" />
        <path d="M70 54c10 4 18 12 20 24" />
        <circle cx="84" cy="74" r="10" />
        <path d="M80 70c2-3 6-3 8 0" />
      </g>
    </svg>
  );
}

function FootprintsHeart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 120" className={className} fill="none" aria-hidden>
      <path
        d="M65 110S10 78 10 40C10 22 23 11 39 15c10 2 20 12 26 24 6-12 16-22 26-24 16-4 29 7 29 25 0 38-55 70-55 70Z"
        stroke={LINE}
        strokeWidth="1.4"
      />
      <g fill={ART}>
        <ellipse cx="52" cy="58" rx="8" ry="11" />
        <circle cx="46" cy="44" r="2.4" />
        <circle cx="51" cy="42" r="2.4" />
        <circle cx="56" cy="43" r="2.2" />
        <ellipse cx="78" cy="64" rx="8" ry="11" />
        <circle cx="72" cy="50" r="2.4" />
        <circle cx="77" cy="48" r="2.4" />
        <circle cx="82" cy="49" r="2.2" />
      </g>
    </svg>
  );
}

function FetalScan({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 130" className={className} fill="none" aria-hidden>
      <g stroke={ART} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M118 30c-20-16-54-14-70 8-12 16-10 44 10 58 22 16 54 8 64-16" />
        <path d="M86 52c-8-2-16 2-18 10-2 9 4 16 12 17 7 1 12-3 14-8" />
        <circle cx="80" cy="60" r="4" />
      </g>
      <path
        d="M14 86h14l6-16 8 30 6-14h16"
        stroke={LINE}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MotherBabyBond({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 120" className={className} fill="none" aria-hidden>
      <g stroke={ART} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="52" cy="38" r="16" />
        <path d="M40 30c0 14 8 24 24 24" />
        <path d="M36 52c-8 8-12 20-12 34" />
        <path d="M70 48c12 2 22 10 26 24" />
        <circle cx="92" cy="72" r="11" />
        <path d="M86 70c3-4 9-4 12 0" />
      </g>
    </svg>
  );
}

export function MotherhoodJourney({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Continuous pastel journey gradient: pregnancy → bonding */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(180deg,#FCEAF2_0%,#F0EAFE_26%,#FDF3DC_52%,#E9F4F8_76%,#EAF4ED_100%)]"
      />

      {/* One continuous flowing line down the whole page */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
      >
        <path
          d="M80 55 C 72 150 40 180 44 255 C 47 330 20 365 22 450 C 24 530 58 565 56 630 C 54 705 22 735 24 810 C 26 882 56 915 52 1000"
          fill="none"
          stroke={LINE}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M80 55 C 72 150 40 180 44 255 C 47 330 20 365 22 450 C 24 530 58 565 56 630 C 54 705 22 735 24 810 C 26 882 56 915 52 1000"
          fill="none"
          stroke={LINE}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.3"
          strokeDasharray="2 7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Hearts at the line's crossover points */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Heart top="18%" left="44%" />
        <Heart top="40%" left="40%" />
        <Heart top="62%" left="52%" />
        <Heart top="84%" left="40%" />
      </div>

      {/* Five illustrations + leaves along the journey */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <PregnantMother className="absolute top-[3%] right-[4%] w-[88px] opacity-70 sm:w-[120px]" />
        <Leaf className="absolute top-[4%] left-[3%] w-16 opacity-50 sm:w-24" />

        <MotherNewborn className="absolute top-[26%] left-[3%] w-[96px] opacity-70 sm:w-[130px]" />
        <Leaf className="absolute top-[30%] right-[4%] w-16 -scale-x-100 opacity-50 sm:w-24" />

        <FootprintsHeart className="absolute top-[50%] left-[5%] w-[80px] opacity-70 sm:w-[110px]" />

        <FetalScan className="absolute top-[70%] right-[5%] w-[100px] opacity-70 sm:w-[135px]" />
        <Leaf className="absolute top-[74%] right-[3%] w-16 -scale-x-100 opacity-50 sm:w-24" />

        <MotherBabyBond className="absolute bottom-[4%] left-[4%] w-[100px] opacity-70 sm:w-[135px]" />
        <Leaf className="absolute bottom-[5%] right-[5%] w-16 -scale-x-100 opacity-50 sm:w-24" />
      </div>

      {/* Content sits above everything */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
