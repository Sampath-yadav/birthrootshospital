export function HeartOutline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden>
      <path
        d="M24 41C24 41 3 28.6 3 14.8 3 7.7 8.5 2.8 15 2.8c4 0 7.3 2 9 5.1 1.7-3.1 5-5.1 9-5.1 6.5 0 12 4.9 12 12 0 13.8-21 26.2-21 26.2Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FootprintHeart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 140" fill="none" className={className} aria-hidden>
      <path
        d="M75 128S14 92 14 50C14 29 27 16 45 16c12 0 23 7 30 18 7-11 18-18 30-18 18 0 31 13 31 34 0 42-61 78-61 78Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <g fill="currentColor" opacity="0.5">
        <path d="M57 78c-7 0-12-6-12-14 0-9 6-17 13-17s11 7 11 15c0 9-5 16-12 16Z" />
        <circle cx="45" cy="44" r="3.6" />
        <circle cx="53" cy="39" r="3.2" />
        <circle cx="61" cy="38" r="2.9" />
        <circle cx="68" cy="41" r="2.6" />
        <path d="M94 88c-7 0-12-6-12-14 0-9 6-17 13-17s11 7 11 15c0 9-5 16-12 16Z" />
        <circle cx="82" cy="54" r="3.6" />
        <circle cx="90" cy="49" r="3.2" />
        <circle cx="98" cy="48" r="2.9" />
        <circle cx="105" cy="51" r="2.6" />
      </g>
    </svg>
  );
}

function LeafMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 50" fill="none" className={className} aria-hidden>
      <path d="M20 8c-2 10-2 22 0 34" stroke="#F9B8D1" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M13 18c5 3 10 3 14 0" stroke="#F9B8D1" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M13 28c5 3 10 3 14 0" stroke="#F9B8D1" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function JourneyDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {/* Soft single wave at bottom */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[120px] w-full sm:h-[160px]"
        aria-hidden
      >
        <path
          d="M0 120c240-40 480 20 720 10s480-30 720 0v70H0Z"
          fill="#F9D5E3"
          opacity="0.30"
        />
      </svg>

      {/* Top-left: large partial pink arc + thin ring + leaf */}
      <svg
        aria-hidden
        viewBox="0 0 300 300"
        className="pointer-events-none absolute -top-16 -left-16 z-0 w-[180px] opacity-45 sm:w-[240px] lg:w-[300px]"
      >
        <circle cx="0" cy="0" r="180" fill="#F9D5E3" />
        <circle cx="0" cy="0" r="200" fill="none" stroke="#F9B8D1" strokeWidth="1.5" />
      </svg>
      <LeafMotif className="pointer-events-none absolute top-6 left-[120px] hidden w-7 opacity-60 sm:block" />

      {/* Top-right: heart with flowing ribbon line */}
      <svg
        aria-hidden
        viewBox="0 0 140 70"
        fill="none"
        className="pointer-events-none absolute top-4 right-4 z-0 hidden w-[130px] opacity-50 lg:block lg:w-[160px]"
      >
        <path d="M10 35c20-18 40 2 55-8s35-8 55 12" stroke="#F9B8D1" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M88 20c-2.5-5-8-7-12-4s-5 8-1.5 12l13.5 16 13.5-16c3.5-4 2.5-9-1.5-12s-9.5-1-12 4Z" stroke="#F45B91" strokeWidth="1.3" fill="none" opacity="0.5" />
      </svg>

      {/* Bottom-right: large partial arc + leaf */}
      <svg
        aria-hidden
        viewBox="0 0 300 300"
        className="pointer-events-none absolute -right-16 -bottom-16 z-0 w-[180px] opacity-40 sm:w-[240px] lg:w-[280px]"
      >
        <circle cx="300" cy="300" r="180" fill="#F9D5E3" />
        <circle cx="300" cy="300" r="200" fill="none" stroke="#F9B8D1" strokeWidth="1.5" />
      </svg>
      <LeafMotif className="pointer-events-none absolute right-[130px] bottom-6 hidden w-6 opacity-55 sm:block" />

      {/* Two small heart outlines */}
      <HeartOutline className="hero-float absolute top-[20%] left-[3%] w-7 text-[#F45B91]/40 sm:w-9" />
      <HeartOutline className="absolute right-[5%] bottom-[20%] w-5 text-[#F45B91]/35 sm:w-7" />

      {/* Footprint heart (top-right area, smaller) */}
      <FootprintHeart className="hero-float absolute top-[10%] right-[6%] hidden w-[100px] text-[#F45B91]/40 lg:block" />
    </div>
  );
}
