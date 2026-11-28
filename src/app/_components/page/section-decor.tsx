/**
 * Subtle, thin-line motherhood-inspired decorations for inner-page sections.
 * Everything is aria-hidden, very low opacity, and pointer-events-none so it
 * never interferes with content, contrast or interaction. Variants vary the
 * shape, side and direction so adjacent sections feel like one continuous
 * journey rather than a repeated stamp.
 */

export type DecorVariant =
  | "curve-left"
  | "curve-right"
  | "hearts"
  | "dots"
  | "floral"
  | "waves"
  | "none";

const STROKE = "#E7A9C4"; // soft rose line, used at low opacity

function Curve({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 800 400"
      className={`absolute bottom-0 h-full w-[60%] max-w-[760px] ${flip ? "right-0 scale-x-[-1]" : "left-0"}`}
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
    >
      <path d="M-40 360 C 160 300, 200 120, 420 160 S 720 320, 860 220" stroke={STROKE} strokeWidth="1.5" opacity="0.5" />
      <path d="M-40 400 C 180 340, 240 180, 460 210 S 740 360, 880 280" stroke={STROKE} strokeWidth="1" opacity="0.32" />
    </svg>
  );
}

function OutlineHeart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 44" className={className} fill="none" aria-hidden>
      <path
        d="M24 40S4 28 4 15.5C4 9 8.5 5 14 5c3.2 0 6.3 1.6 8 4.3C23.7 6.6 26.8 5 30 5c5.5 0 10 4 10 10.5C40 28 24 40 24 40Z"
        stroke={STROKE}
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function SectionDecor({ variant }: { variant: DecorVariant }) {
  if (variant === "none") return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-[1] overflow-hidden"
    >
      {variant === "curve-left" && <Curve />}
      {variant === "curve-right" && <Curve flip />}

      {variant === "waves" && (
        <svg
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[160px] w-full"
          fill="none"
          aria-hidden
        >
          <path d="M0 120 C 200 80, 400 160, 600 120 S 1000 60, 1200 110" stroke={STROKE} strokeWidth="1.5" opacity="0.4" />
          <path d="M0 150 C 220 110, 420 190, 620 150 S 1020 95, 1200 140" stroke={STROKE} strokeWidth="1" opacity="0.26" />
        </svg>
      )}

      {variant === "hearts" && (
        <>
          <OutlineHeart className="absolute top-10 right-[6%] w-10 opacity-[0.22] sm:w-14" />
          <OutlineHeart className="absolute bottom-12 left-[4%] w-8 opacity-[0.16] sm:w-10" />
          <OutlineHeart className="absolute top-1/2 left-[46%] hidden w-6 opacity-[0.12] lg:block" />
        </>
      )}

      {variant === "dots" && (
        <svg
          viewBox="0 0 120 120"
          className="absolute top-8 right-[5%] w-24 opacity-30 sm:w-32"
          fill={STROKE}
          aria-hidden
        >
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 5 }).map((_, c) => (
              <circle key={`${r}-${c}`} cx={10 + c * 25} cy={10 + r * 25} r="2.4" />
            )),
          )}
        </svg>
      )}

      {variant === "floral" && (
        <svg
          viewBox="0 0 300 300"
          className="absolute -bottom-10 -left-10 w-[220px] opacity-25 sm:w-[300px]"
          fill="none"
          aria-hidden
        >
          <g stroke={STROKE} strokeWidth="1.2">
            {Array.from({ length: 9 }).map((_, i) => {
              const a = (i / 8) * Math.PI - Math.PI / 2;
              const x = 150 + Math.cos(a) * 120;
              const y = 290 + Math.sin(a) * 120;
              return <path key={i} d={`M150 290 Q ${(150 + x) / 2 + 12} ${(290 + y) / 2} ${x} ${y}`} />;
            })}
          </g>
        </svg>
      )}
    </div>
  );
}
