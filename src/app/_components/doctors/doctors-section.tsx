import Link from "next/link";

import { DoctorsExplorer } from "~/app/_components/doctors/doctors-explorer";
import { Reveal } from "~/app/_components/ui/reveal";
import { DOCTORS, type Doctor } from "~/config/doctors";

/**
 * Meet your doctors.
 *
 * The section itself is server-rendered; only the grid below the heading is a
 * client component, because the speciality filters and pagination need state.
 */
export function DoctorsSection({
  doctors = DOCTORS,
  eyebrow = "Our expert team",
  heading = "Meet your doctors",
  subtitle = "Choose a specialist and book your visit online.",
  id = "doctors",
}: {
  doctors?: Doctor[];
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  id?: string;
} = {}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative isolate overflow-hidden bg-white py-16 sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/Theams/doctor-section-theme.png')] bg-cover bg-center bg-no-repeat"
      />

      <div className="site-container">
        <Reveal className="text-center">
          <p className="text-brand-strong flex items-center justify-center gap-4 text-[0.68rem] font-bold tracking-[0.22em] uppercase sm:text-[0.74rem] sm:tracking-[0.3em]">
            <span
              aria-hidden
              className="bg-brand-strong/40 hidden h-px w-10 sm:block sm:w-16"
            />
            <span className="whitespace-nowrap">{eyebrow}</span>
            <span
              aria-hidden
              className="bg-brand-strong/40 hidden h-px w-10 sm:block sm:w-16"
            />
          </p>
          <h2
            id={`${id}-title`}
            className="font-display text-ink mt-4 text-[clamp(1.7rem,3.6vw,2.7rem)] leading-tight font-extrabold text-balance"
          >
            {heading}
          </h2>
          <p className="text-charcoal mx-auto mt-3 max-w-2xl text-[15px] text-balance sm:text-lg">
            {subtitle}
          </p>
        </Reveal>

        <DoctorsExplorer doctors={doctors} />

        <Reveal delay={180} className="mt-10 text-center">
          <Link
            href="/specialists"
            className="text-brand-deep decoration-brand-soft text-[0.95rem] font-bold underline underline-offset-4 hover:decoration-current"
          >
            View all specialists
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
