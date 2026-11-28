"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  Baby,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  HeartPulse,
  LayoutGrid,
  Microscope,
  Scan,
  Stethoscope,
  TestTube,
} from "lucide-react";
import { useMemo, useState } from "react";

import { DoctorCard } from "~/app/_components/doctors/doctor-card";
import { type Doctor } from "~/config/doctors";
import { SPECIALITIES, type SpecialityId } from "~/config/specialities";
import { cn } from "~/lib/utils";

const ICONS: Record<SpecialityId, React.ComponentType<{ className?: string }>> =
  {
    maternity: Stethoscope,
    gynaecology: HeartPulse,
    laparoscopy: Microscope,
    fertility: TestTube,
    fetal: Scan,
    newborn: Baby,
    embryology: FlaskConical,
    anesthesiology: Activity,
  };

/** Cards per page: two rows of four on a wide screen. */
const PER_PAGE = 8;

/**
 * The doctors grid with its speciality filters and pagination.
 *
 * Filtering happens in the browser with no navigation, so the chips stay
 * instant. Only specialities that actually have a doctor get a chip, so a
 * visitor can never land on an empty result by clicking one.
 */
export function DoctorsExplorer({ doctors }: { doctors: Doctor[] }) {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<SpecialityId | "all">("all");
  const [page, setPage] = useState(0);

  const available = useMemo(
    () =>
      SPECIALITIES.filter((s) =>
        doctors.some((d) => d.specialities.includes(s.id)),
      ),
    [doctors],
  );

  const shown = useMemo(
    () =>
      filter === "all"
        ? doctors
        : doctors.filter((d) => d.specialities.includes(filter)),
    [doctors, filter],
  );

  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const current = Math.min(page, pages - 1);
  const slice = shown.slice(current * PER_PAGE, current * PER_PAGE + PER_PAGE);

  const choose = (id: SpecialityId | "all") => {
    setFilter(id);
    setPage(0);
  };

  const chip = (
    id: SpecialityId | "all",
    label: string,
    Icon: React.ComponentType<{ className?: string }>,
  ) => {
    const on = filter === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => choose(id)}
        aria-pressed={on}
        className={cn(
          "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[0.86rem] font-bold whitespace-nowrap transition-all duration-300",
          on
            ? "from-brand-strong border-transparent bg-gradient-to-r to-[#C8195C] text-white shadow-[0_12px_26px_-12px_rgba(200,25,92,0.8)]"
            : "border-line text-ink hover:border-brand-soft hover:bg-brand-tint-1 bg-white",
        )}
      >
        <Icon className={cn("size-4", on ? "text-white" : "text-brand-deep")} />
        {label}
      </button>
    );
  };

  return (
    <div>
      {/* Filters */}
      <div
        role="group"
        aria-label="Filter doctors by speciality"
        className="scrollbar-none -mx-4 mt-8 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {chip("all", "All Doctors", LayoutGrid)}
        {available.map((s) => chip(s.id, s.label, ICONS[s.id]))}
      </div>

      <p aria-live="polite" className="sr-only">
        {shown.length} {shown.length === 1 ? "doctor" : "doctors"} shown
      </p>

      {/* Grid */}
      <ul className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {slice.map((doctor, i) => (
            <motion.li
              key={doctor.id}
              layout={!reduced}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{
                duration: reduced ? 0 : 0.42,
                delay: reduced ? 0 : i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <DoctorCard doctor={doctor} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {shown.length === 0 && (
        <p className="text-charcoal mt-10 text-center">
          No doctors listed under this speciality yet.
        </p>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <nav
          aria-label="Doctor pages"
          className="mt-10 flex items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={current === 0}
            aria-label="Previous page"
            className="border-line text-ink hover:border-brand-soft hover:text-brand-deep grid size-10 place-items-center rounded-full border bg-white transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>

          <span className="flex items-center gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={`Page ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  i === current
                    ? "bg-brand-strong w-7"
                    : "bg-brand-soft hover:bg-brand-strong/60 w-2.5",
                )}
              />
            ))}
          </span>

          <button
            type="button"
            onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
            disabled={current === pages - 1}
            aria-label="Next page"
            className="border-line text-ink hover:border-brand-soft hover:text-brand-deep grid size-10 place-items-center rounded-full border bg-white transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </nav>
      )}
    </div>
  );
}
