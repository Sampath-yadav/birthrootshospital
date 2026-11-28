import { CalendarCheck, Phone } from "lucide-react";
import Link from "next/link";

import { Reveal } from "~/app/_components/ui/reveal";
import { Button } from "~/components/ui/button";
import { BRAND } from "~/config/brand";
import { BOOK_HREF } from "~/config/navigation";

/** Small dotted-grid accent, matching the motif used elsewhere on the site. */
function DotGrid({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 44" fill="#F9B8D1" className={className} aria-hidden>
      {[0, 1, 2, 3].map((col) =>
        [0, 1, 2].map((row) => (
          <circle key={`${col}-${row}`} cx={6 + col * 16} cy={6 + row * 16} r="2.4" />
        )),
      )}
    </svg>
  );
}

export function FinalCta({
  heading = "Need a consultation, lab test or ultrasound?",
  subtitle = "Book your appointment with our expert team.",
  primary = { label: "Book Appointment", href: BOOK_HREF },
  secondary = {
    label: `Call ${BRAND.helpline.label}`,
    href: `tel:${BRAND.helpline.tel}`,
  },
}: {
  heading?: string;
  subtitle?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
} = {}) {
  return (
    <section id="cta" aria-labelledby="cta-title" className="pb-8 sm:pb-12">
      <div className="site-container">
        <div className="section-inner">
          <Reveal className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FDE8F0] to-[#FCE0EB] px-5 py-5 sm:px-8 sm:py-6">
            {/* Dotted-grid accent, top-right */}
            <DotGrid className="pointer-events-none absolute top-4 right-5 hidden w-[56px] opacity-70 sm:block" />

            <div className="relative z-10 flex flex-col items-center gap-5 lg:flex-row lg:gap-6">
              {/* Calendar icon */}
              <div className="bg-brand-tint-1 grid size-12 shrink-0 place-items-center rounded-2xl shadow-sm lg:size-14">
                <CalendarCheck
                  className="text-brand-deep size-6 lg:size-7"
                  aria-hidden
                />
              </div>

              {/* Text */}
              <div className="min-w-0 flex-1 text-center lg:text-left">
                <h2
                  id="cta-title"
                  className="font-display text-ink text-[clamp(1.05rem,2.2vw,1.3rem)] leading-snug font-extrabold"
                >
                  {heading}
                </h2>
                <p className="text-charcoal mt-1 text-[0.9rem]">{subtitle}</p>
              </div>

              {/* Buttons */}
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href={primary.href}>
                    <CalendarCheck className="size-5" aria-hidden />
                    {primary.label}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={secondary.href}>
                    <Phone className="size-5" aria-hidden />
                    {secondary.label}
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
