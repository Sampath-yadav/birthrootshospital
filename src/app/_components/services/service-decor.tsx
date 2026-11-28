function OverlappingRings({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 50" fill="none" className={className} aria-hidden>
      <circle cx="28" cy="25" r="16" stroke="#F9B8D1" strokeWidth="2" />
      <circle cx="50" cy="25" r="16" stroke="#F9B8D1" strokeWidth="2" />
    </svg>
  );
}

function FootprintHeart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden>
      <path
        d="M60 108S16 80 16 48c0-18 12-30 22-30 8 0 15 5 22 14 7-9 14-14 22-14 10 0 22 12 22 30 0 32-44 60-44 60Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g fill="currentColor" opacity="0.6">
        <path d="M46 68c-5 0-10-5-10-12s5-14 11-14 9 6 9 13-5 13-10 13Z" />
        <circle cx="36" cy="40" r="3" />
        <circle cx="43" cy="36" r="2.6" />
        <circle cx="50" cy="35" r="2.4" />
        <circle cx="56" cy="37" r="2.2" />
        <path d="M78 76c-5 0-10-5-10-12s5-14 11-14 9 6 9 13-5 13-10 13Z" />
        <circle cx="68" cy="48" r="3" />
        <circle cx="75" cy="44" r="2.6" />
        <circle cx="82" cy="43" r="2.4" />
        <circle cx="88" cy="45" r="2.2" />
      </g>
    </svg>
  );
}

function LeafMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 48" fill="none" className={className} aria-hidden>
      <path d="M18 6c-3 10-3 22 0 36" stroke="#F9B8D1" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M10 16c5 3 11 3 16 0" stroke="#F9B8D1" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M11 26c4 3 10 3 14 0" stroke="#F9B8D1" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function ServiceDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* ═══ Top-left: organic flowing wave (theme 2 style) ═══ */}
      <svg
        viewBox="0 0 600 400"
        fill="none"
        className="absolute -top-10 -left-16 w-[280px] sm:w-[360px] lg:w-[480px]"
      >
        {/* Filled flowing wave */}
        <path
          d="M0 0h60c0 0 20 80 80 140s140 80 200 90 160-10 200-50l60-60V0H0Z"
          fill="#F9D5E3"
          opacity="0.45"
        />
        {/* Thin stroke outline following the wave */}
        <path
          d="M60 0c0 0 20 80 80 140s140 80 200 90 160-10 200-50l60-60"
          stroke="#F9B8D1"
          strokeWidth="1.5"
          opacity="0.6"
        />
        {/* Second thinner outer stroke for depth */}
        <path
          d="M0 40c40 20 80 100 140 160s160 80 220 85 170-15 210-60"
          stroke="#F9B8D1"
          strokeWidth="1"
          opacity="0.35"
        />
      </svg>

      {/* Overlapping rings near top-left wave */}
      <OverlappingRings className="absolute top-[60px] left-[100px] w-[55px] opacity-50 sm:top-[70px] sm:left-[160px] sm:w-[65px] lg:left-[220px] lg:w-[75px] lg:opacity-60" />

      {/* Leaf near top-left */}
      <LeafMotif className="absolute top-[20px] left-[90px] w-[22px] opacity-45 sm:left-[140px] sm:w-[26px] lg:left-[200px] lg:opacity-55" />

      {/* ═══ Top-right: large crescent arc (theme 2 style) ═══ */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute -top-16 -right-16 w-[200px] sm:w-[260px] lg:w-[340px]"
      >
        {/* Thick filled crescent */}
        <path
          d="M400 0c0 0-20 60-20 140s30 120 20 180"
          stroke="#F9D5E3"
          strokeWidth="80"
          strokeLinecap="round"
          opacity="0.40"
        />
        {/* Thin outline ring */}
        <circle cx="420" cy="0" r="200" fill="none" stroke="#F9B8D1" strokeWidth="1.5" opacity="0.5" />
      </svg>

      {/* Leaf near top-right arc */}
      <LeafMotif className="absolute top-6 right-[12%] hidden w-[24px] opacity-55 sm:block lg:w-[28px]" />

      {/* ═══ Bottom-left: soft pink blob ═══ */}
      <svg
        viewBox="0 0 300 300"
        fill="none"
        className="absolute -bottom-14 -left-14 w-[140px] sm:w-[180px] lg:w-[220px]"
      >
        <circle cx="0" cy="300" r="160" fill="#F9D5E3" opacity="0.35" />
      </svg>

      {/* Leaf near bottom-left */}
      <LeafMotif className="absolute bottom-8 left-[6%] w-[22px] opacity-50 sm:w-[26px] lg:w-[28px]" />

      {/* ═══ Bottom: flowing wave line across full width ═══ */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[80px] w-full sm:h-[100px] lg:h-[120px]"
      >
        {/* Soft filled wave */}
        <path
          d="M0 80c120-30 240 10 360 0s240-30 360-10 240 30 360 15 240-25 360-10v45H0Z"
          fill="#F9D5E3"
          opacity="0.30"
        />
        {/* Flowing line stroke */}
        <path
          d="M0 70c120-30 240 15 400 5s280-25 400-5 280 20 400 10 240-15 240-15"
          fill="none"
          stroke="#F9B8D1"
          strokeWidth="1.5"
          opacity="0.50"
        />
      </svg>

      {/* ═══ Bottom-right: footprint heart on the wave ═══ */}
      <FootprintHeart className="absolute right-[5%] bottom-[30px] w-[70px] text-[#F9B8D1] sm:right-[6%] sm:bottom-[40px] sm:w-[85px] lg:right-[8%] lg:bottom-[45px] lg:w-[100px]" />
    </div>
  );
}
