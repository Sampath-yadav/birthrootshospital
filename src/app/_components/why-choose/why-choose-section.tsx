"use client";

import { useCallback, useRef, useState } from "react";
import { Play } from "lucide-react";

import { Reveal } from "~/app/_components/ui/reveal";

const YOUTUBE_ID = "zuvkD-z8Fzg";

/* ------------------------------------------------------------------ */
/*  Feature highlight icons (inline SVG, matching the reference)       */
/* ------------------------------------------------------------------ */

function ExpertSpecialistsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="#E91E63" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="24" cy="14" r="7" />
      <path d="M12 38c0-6.627 5.373-12 12-12s12 5.373 12 12" />
      <path d="M24 10v2M21.5 12.5l1 1.5M26.5 12.5l-1 1.5" />
      <circle cx="24" cy="14" r="3" fill="#FCE4EC" stroke="none" />
    </svg>
  );
}

function AdvancedFacilitiesIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="#E91E63" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="8" y="14" width="32" height="24" rx="3" />
      <path d="M8 22h32" />
      <path d="M20 6h8v8h-8z" />
      <path d="M24 18v4M22 20h4" />
      <rect x="14" y="28" width="6" height="6" rx="1" fill="#FCE4EC" stroke="#E91E63" />
      <rect x="28" y="28" width="6" height="6" rx="1" fill="#FCE4EC" stroke="#E91E63" />
    </svg>
  );
}

function PersonalisedCareIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="#E91E63" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M24 42s-14-9-14-19c0-5 3.5-9 8-9 3 0 4.5 1.5 6 4 1.5-2.5 3-4 6-4 4.5 0 8 4 8 9 0 10-14 19-14 19Z" fill="#FCE4EC" />
      <path d="M14 34c-4-2-6-4-6-6 2-1 4 0 6 2M34 34c4-2 6-4 6-6-2-1-4 0-6 2" />
    </svg>
  );
}

function MotherBabyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="#E91E63" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="20" cy="12" r="5" />
      <circle cx="32" cy="16" r="3.5" />
      <path d="M10 38c0-5.523 4.477-10 10-10 2.5 0 4.8.9 6.5 2.5" />
      <path d="M24 38c0-4.418 3.582-8 8-8s8 3.582 8 8" />
      <circle cx="20" cy="12" r="2" fill="#FCE4EC" stroke="none" />
    </svg>
  );
}

const FEATURES = [
  { icon: ExpertSpecialistsIcon, label: "Expert\nSpecialists" },
  { icon: AdvancedFacilitiesIcon, label: "Advanced\nFacilities" },
  { icon: PersonalisedCareIcon, label: "Personalised\nCare" },
  { icon: MotherBabyIcon, label: "Mother & Baby\nFocused" },
] as const;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function WhyChooseSection() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLDivElement>(null);

  const handlePlay = useCallback(() => {
    setPlaying(true);
  }, []);

  const scrollToVideo = useCallback(() => {
    videoRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => setPlaying(true), 500);
  }, []);

  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#FFF9FC] to-white py-16 sm:py-20 lg:py-24"
    >
      {/* ---- Decorative background ---- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* Top-left arc */}
        <svg viewBox="0 0 200 200" className="absolute -top-12 -left-12 w-[180px] opacity-30 sm:w-[260px] lg:-top-16 lg:-left-16 lg:w-[340px]">
          <circle cx="100" cy="100" r="90" fill="none" stroke="#E91E63" strokeWidth="3" />
        </svg>
        {/* Bottom-right arc */}
        <svg viewBox="0 0 200 200" className="absolute -right-16 -bottom-16 w-[200px] opacity-20 sm:w-[280px] lg:w-[360px]">
          <circle cx="100" cy="100" r="85" fill="none" stroke="#FF5CA8" strokeWidth="2.5" />
        </svg>
        {/* Centre-right dot */}
        <div className="absolute top-1/2 right-[46%] hidden size-4 -translate-y-1/2 rounded-full bg-[#E91E63]/30 lg:block" />
        {/* Soft blobs */}
        <div className="absolute top-[10%] right-[5%] size-[200px] rounded-full bg-[#FCE4EC]/50 blur-[80px]" />
        <div className="absolute bottom-[10%] left-[5%] size-[160px] rounded-full bg-[#FCE4EC]/40 blur-[60px]" />
      </div>

      <div className="site-container">
        <div className="section-inner">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

            {/* ---- Left: Video ---- */}
            <Reveal className="relative">
              {/* Pink ring decoration behind video */}
              <svg
                aria-hidden
                viewBox="0 0 500 500"
                className="pointer-events-none absolute -top-6 -left-6 z-0 w-[calc(100%+48px)] opacity-25"
              >
                <circle cx="80" cy="80" r="70" fill="none" stroke="#E91E63" strokeWidth="3" />
              </svg>

              <div
                ref={videoRef}
                className="relative z-10 aspect-video w-full overflow-hidden rounded-[18px] bg-black shadow-[0_12px_40px_-8px_rgba(0,0,0,0.15)]"
              >
                {playing ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1`}
                    title="Birth Roots Hospital – Our Story"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 size-full border-0"
                  />
                ) : (
                  <button
                    onClick={handlePlay}
                    className="group absolute inset-0 z-10 grid place-items-center"
                    aria-label="Play video: Birth Roots Hospital – Our Story"
                  >
                    {/* YouTube thumbnail */}
                    <img
                      src={`https://img.youtube.com/vi/${YOUTUBE_ID}/maxresdefault.jpg`}
                      alt=""
                      className="absolute inset-0 size-full object-cover"
                      loading="lazy"
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30" />
                    {/* Play circle */}
                    <div className="relative grid size-16 place-items-center rounded-full border-[3px] border-white bg-white/20 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 sm:size-20">
                      <Play className="size-7 fill-white text-white sm:size-9" />
                    </div>
                  </button>
                )}
              </div>

              {/* Bottom-right arc accent */}
              <svg
                aria-hidden
                viewBox="0 0 200 200"
                className="pointer-events-none absolute -right-4 -bottom-4 z-0 w-[100px] opacity-25 sm:w-[140px]"
              >
                <circle cx="100" cy="100" r="80" fill="none" stroke="#FF5CA8" strokeWidth="3" />
              </svg>
            </Reveal>

            {/* ---- Right: Content ---- */}
            <div>
              <Reveal>
                <p className="flex items-center gap-3 text-[0.75rem] font-bold tracking-[0.22em] uppercase text-[#E91E63]">
                  Why Choose
                  <span aria-hidden className="h-px w-10 bg-[#E91E63]/40" />
                </p>
                <h2
                  id="why-choose-title"
                  className="font-display mt-3 text-[clamp(1.6rem,3.6vw,2.6rem)] leading-tight font-extrabold text-[#4A1535]"
                >
                  Birth Roots Hospital?
                </h2>
              </Reveal>

              <Reveal delay={80}>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-[#424252]">
                  At Birth Roots Hospital, we bring together expert care, advanced
                  technology and a compassionate team to support you through every
                  stage — from planning a pregnancy to childbirth and your baby&rsquo;s
                  healthy growth.
                </p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-[#424252]">
                  With a strong focus on{" "}
                  <strong className="font-semibold text-[#4A1535]">fertility</strong>,{" "}
                  <strong className="font-semibold text-[#4A1535]">safe maternity care</strong>,{" "}
                  <strong className="font-semibold text-[#4A1535]">fetal medicine</strong>{" "}
                  and newborn wellness, we create a warm, family-centred experience
                  where you feel heard, supported and confident at every step.
                </p>
              </Reveal>

              {/* Features */}
              <Reveal delay={160}>
                <div className="mt-8 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
                  {FEATURES.map(({ icon: Icon, label }, i) => (
                    <div
                      key={label}
                      className={`flex flex-col items-center text-center ${
                        i > 0 ? "sm:border-l sm:border-[#F8BBD0]/60" : ""
                      }`}
                    >
                      <div className="grid size-14 place-items-center rounded-full bg-[#FCE4EC]">
                        <Icon className="size-8" />
                      </div>
                      <p className="mt-2.5 whitespace-pre-line text-[0.8rem] font-bold leading-snug text-[#4A1535]">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* CTA */}
              <Reveal delay={220}>
                <div className="mt-8">
                  <button
                    onClick={scrollToVideo}
                    className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#E91E63] to-[#FF5CA8] px-7 py-3.5 text-[0.9rem] font-bold text-white shadow-[0_8px_24px_-6px_rgba(233,30,99,0.45)] transition-all duration-300 hover:shadow-[0_12px_32px_-4px_rgba(233,30,99,0.55)] hover:brightness-105 active:scale-[0.97]"
                  >
                    <Play className="size-5 fill-white" aria-hidden />
                    Watch Our Story
                    <span aria-hidden>&rarr;</span>
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
