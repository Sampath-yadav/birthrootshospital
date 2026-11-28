import { CalendarDays, Crown, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { type Doctor } from "~/config/doctors";
import { isTodo } from "~/lib/todo";

/** "Dr. Shruthi Goli" → "SG" */
export function initials(name: string) {
  return name
    .replace(/^dr\.?\s+/i, "")
    .replace(/\b[a-z]\.\s*/gi, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Portrait on a pale pink backdrop, or initials until a real photo exists. */
export function DoctorPortrait({
  doctor,
  sizes,
  className,
}: {
  doctor: Doctor;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={`from-brand-tint-1 to-brand-soft relative grid place-items-center overflow-hidden bg-gradient-to-b ${className ?? ""}`}
    >
      {doctor.photo ? (
        <Image
          src={doctor.photo}
          alt={`${doctor.name} at Birth Roots Hospital`}
          fill
          sizes={sizes}
          style={{ objectPosition: doctor.photoPosition }}
          className="object-cover"
        />
      ) : (
        // No stock photography: initials until the hospital supplies a real portrait.
        <span
          aria-hidden
          className="font-display text-brand-deep grid size-24 place-items-center rounded-full bg-white/80 text-3xl font-extrabold"
        >
          {initials(doctor.name)}
        </span>
      )}
    </div>
  );
}

/**
 * Doctor card: the portrait sits on a soft blush panel, a white card foot
 * curves up over it carrying the name, speciality and qualification, and the
 * two actions close it off. Only the chief consultant carries the badge, and
 * any line the hospital has not confirmed yet is simply left out.
 */
export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const department = isTodo(doctor.department) ? null : doctor.department;
  const qualification = isTodo(doctor.qualification)
    ? null
    : doctor.qualification;

  return (
    <article className="group border-line relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border-[1.5px] bg-white shadow-[0_18px_40px_-28px_rgba(214,51,108,0.45)] transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-border-strong hover:shadow-[0_28px_60px_-28px_rgba(214,51,108,0.55)]">
      {/* Portrait on blush, with the soft wave the card foot rises out of */}
      <div className="relative">
        <div className="from-brand-tint-1 to-brand-soft/70 relative aspect-[4/3.35] w-full overflow-hidden bg-gradient-to-b">
          {doctor.photo ? (
            <Image
              src={doctor.photo}
              alt={`${doctor.name} at Birth Roots Hospital`}
              fill
              sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 320px"
              style={{ objectPosition: doctor.photoPosition ?? "50% 20%" }}
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          ) : (
            <span
              aria-hidden
              className="font-display text-brand-deep absolute inset-0 m-auto grid size-24 place-items-center rounded-full bg-white/80 text-3xl font-extrabold"
            >
              {initials(doctor.name)}
            </span>
          )}

          {doctor.chiefConsultant && (
            <span className="from-brand-strong absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r to-[#C8195C] px-3 py-1.5 text-[0.72rem] font-extrabold text-white shadow-[0_8px_20px_-8px_rgba(200,25,92,0.7)]">
              <Crown className="size-3.5" aria-hidden />
              Chief Consultant
            </span>
          )}
        </div>

        {/* The white foot curves up over the photo */}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-9 rounded-t-[26px] bg-white"
        />
      </div>

      <div className="relative flex flex-1 flex-col px-5 pb-5">
        <h3 className="font-display text-ink text-[1.18rem] leading-tight font-extrabold">
          <Link
            href={`/specialists/${doctor.slug}`}
            className="rounded-sm outline-offset-4 after:absolute after:inset-0 after:content-[''] focus-visible:outline-2"
          >
            {doctor.name}
          </Link>
        </h3>

        {department && (
          <p className="text-brand-deep mt-1 text-[0.9rem] font-bold">
            {department}
          </p>
        )}
        {qualification && (
          <p className="text-charcoal mt-1 text-[0.82rem]">{qualification}</p>
        )}

        {/* Both actions sit above the card-wide link so they stay clickable.
            Stacked full-width rows rather than a side-by-side pair: a row
            layout's flex items default to a min-width equal to their own
            (nowrap) label, so whenever the grid packs cards narrower than
            both labels' combined width — a denser column count, a tablet
            breakpoint, anywhere — the second button is pushed out past the
            card's edge instead of shrinking. Full width removes that failure
            mode entirely, at any card width. */}
        <div className="mt-4 flex flex-1 flex-col justify-end gap-2">
          <Link
            href={`/book?doctor=${doctor.slug}`}
            className="from-brand-strong relative z-10 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r to-[#C8195C] px-3 text-[0.85rem] font-bold whitespace-nowrap text-white shadow-[0_10px_24px_-12px_rgba(200,25,92,0.8)] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
          >
            <CalendarDays className="size-4 shrink-0" aria-hidden />
            Book Appointment
          </Link>
          <Link
            href={`/specialists/${doctor.slug}`}
            className="border-line text-ink hover:border-brand-soft hover:bg-brand-tint-1 relative z-10 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full border bg-white px-3 text-[0.85rem] font-bold whitespace-nowrap transition-colors"
          >
            <UserRound className="size-4 shrink-0" aria-hidden />
            View Profile
          </Link>
        </div>
      </div>
    </article>
  );
}
