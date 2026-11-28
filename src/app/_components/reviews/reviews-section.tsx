import { ReviewsRow } from "~/app/_components/reviews/reviews-row";
import { Stars } from "~/app/_components/reviews/stars";
import { Reveal } from "~/app/_components/ui/reveal";
import { GOOGLE, REVIEWS } from "~/config/reviews";

/**
 * Real Google reviews, shown as text with no Google logo and no review schema markup.
 * The summary rating is the hospital's live Google rating. TODO(confirm) on launch day.
 */
export function ReviewsSection() {
  const anyRated = REVIEWS.some((r) => r.rating !== null);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative isolate overflow-hidden bg-white section-y w-full"
    >
      {/* ---- Theme 6 decorative elements ---- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* Top-left: large partial pink arc (continuing from doctors' bottom-right) */}
        <svg viewBox="0 0 300 300" className="absolute -top-20 -left-20 w-[200px] opacity-[0.42] lg:w-[300px]">
          <circle cx="0" cy="0" r="200" fill="#F9D5E3" />
          <circle cx="0" cy="0" r="220" fill="none" stroke="#F9B8D1" strokeWidth="1.5" />
        </svg>

        {/* Top-left: small pink ring */}
        <svg viewBox="0 0 40 40" fill="none" className="absolute top-10 left-[14%] hidden size-7 opacity-55 md:block">
          <circle cx="20" cy="20" r="14" stroke="#F9B8D1" strokeWidth="2" />
        </svg>

        {/* Bottom-right: large partial pink arc */}
        <svg viewBox="0 0 300 300" className="absolute -right-20 -bottom-20 w-[200px] opacity-[0.42] lg:w-[300px]">
          <circle cx="300" cy="300" r="200" fill="#F9D5E3" />
          <circle cx="300" cy="300" r="220" fill="none" stroke="#F9B8D1" strokeWidth="1.5" />
        </svg>

        {/* Bottom-right: small ring */}
        <svg viewBox="0 0 40 40" fill="none" className="absolute right-[12%] bottom-10 hidden size-6 opacity-50 md:block">
          <circle cx="20" cy="20" r="12" stroke="#F9B8D1" strokeWidth="2" />
        </svg>

        {/* Small leaf near bottom-right arc */}
        <svg viewBox="0 0 30 40" fill="none" className="absolute right-[8%] bottom-[22%] hidden w-[20px] opacity-50 lg:block">
          <path d="M15 4c-4 6-5 14-3 22" stroke="#F9B8D1" strokeWidth="1" strokeLinecap="round" />
          <path d="M9 14c3-1 7-1 10 0" stroke="#F9B8D1" strokeWidth="1" strokeLinecap="round" />
          <path d="M10 20c3-1 6-1 8 0" stroke="#F9B8D1" strokeWidth="1" strokeLinecap="round" />
        </svg>

        {/* Center-bottom: flowing line with heart (theme 6) */}
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-2 h-[50px] w-full opacity-45">
          <path d="M0 40c200-20 350 10 500 0s100-15 100-15" fill="none" stroke="#F9B8D1" strokeWidth="1.2" />
          <path d="M600 28c-2-5-8-7-12-4s-5 8-2 12l14 16 14-16c3-4 2-9-2-12s-10-1-12 4Z" fill="none" stroke="#F45B91" strokeWidth="1.2" opacity="0.7" />
          <path d="M614 40c150 10 250-15 400 0s186 15 186 15" fill="none" stroke="#F9B8D1" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="site-container">
        <div className="section-inner text-center">
          <Reveal>
            <h2 id="reviews-title" className="section-title">
              What our patients say about us
            </h2>
          </Reveal>

          <Reveal delay={90}>
            <p className="border-line mx-auto mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border bg-white px-4 py-2">
              <Stars
                value={GOOGLE.rating}
                label={`Rated ${GOOGLE.rating} out of 5 on Google`}
                size={18}
              />
              <span className="font-display text-ink text-lg font-extrabold">
                {GOOGLE.rating}
              </span>
              <span className="text-charcoal text-[0.95rem]">
                from {GOOGLE.count} Google reviews
              </span>
            </p>
            {!anyRated && (
              <p className="sr-only">
                Individual star counts are not shown; open the reviews on Google
                to see each one.
              </p>
            )}
          </Reveal>
        </div>
      </div>

      {/* Full-bleed so the neighbouring cards crop at the screen edges */}
      <div className="mt-8 sm:mt-10">
        <ReviewsRow />
      </div>

      <div className="site-container">
        <div className="section-inner mt-6 text-center">
          <a
            href={GOOGLE.url}
            target="_blank"
            rel="noopener"
            className="text-brand-deep decoration-brand-soft text-[0.95rem] font-bold underline underline-offset-4 hover:decoration-current"
          >
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
