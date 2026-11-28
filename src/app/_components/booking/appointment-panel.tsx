"use client";

import {
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Lock,
  MapPin,
  Stethoscope,
  Sunrise,
  Sunset,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { initials } from "~/app/_components/doctors/doctor-card";
import { Button } from "~/components/ui/button";
import { BRAND } from "~/config/brand";
import { cn } from "~/lib/utils";
import { api } from "~/trpc/react";

export type PanelDoctor = {
  slug: string;
  name: string;
  specialities: { id: string; label: string }[];
  photo?: string;
  photoPosition?: string;
  qualification?: string;
  department?: string;
};

type Day = { value: string; weekday: string; label: string };
type TimeOfDay = "morning" | "afternoon" | "evening";

/**
 * OPD hours the time-slot grid is generated from. The hospital has not
 * confirmed its exact timings, so these are a standard OB-GYN clinic's
 * morning/evening hours; adjust them here once confirmed and every slot
 * updates automatically.
 */
// TODO(confirm): exact OPD hours.
const PERIODS: {
  id: TimeOfDay;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  start: string;
  end: string;
}[] = [
  { id: "morning", label: "Morning", icon: Sunrise, start: "09:00", end: "13:00" },
  { id: "evening", label: "Evening", icon: Sunset, start: "17:00", end: "20:00" },
];
/** Slots are offered every 20 minutes within each period above. */
const SLOT_STEP_MIN = 20;

/** "09:20" -> "9:20 AM" */
function formatSlot(hhmm: string) {
  const parts = hhmm.split(":");
  const h = Number(parts[0]);
  const m = parts[1];
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

/** Which `PERIODS` entry a chosen "HH:MM" slot falls in. */
function periodFor(value: string): TimeOfDay {
  const [h, m] = value.split(":").map(Number);
  const mins = (h ?? 0) * 60 + (m ?? 0);
  for (const p of PERIODS) {
    const [sh, sm] = p.start.split(":").map(Number);
    const [eh, em] = p.end.split(":").map(Number);
    if (mins >= (sh ?? 0) * 60 + (sm ?? 0) && mins < (eh ?? 0) * 60 + (em ?? 0))
      return p.id;
  }
  return "morning";
}

/** Every 20-minute slot in a period. Slots already in the past (only
 * possible when the chosen day is today) come back marked disabled —
 * nothing here is a real booked/unavailable slot, since the hospital has no
 * live schedule; a visitor simply cannot propose a time that has passed. */
function slotsInPeriod(period: (typeof PERIODS)[number], isToday: boolean) {
  const [sh, sm] = period.start.split(":").map(Number);
  const [eh, em] = period.end.split(":").map(Number);
  const startMin = (sh ?? 0) * 60 + (sm ?? 0);
  const endMin = (eh ?? 0) * 60 + (em ?? 0);
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const out: { value: string; label: string; disabled: boolean }[] = [];
  for (let m = startMin; m < endMin; m += SLOT_STEP_MIN) {
    const value = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    out.push({
      value,
      label: formatSlot(value),
      disabled: isToday && m <= nowMin,
    });
  }
  return out;
}

/** How many days a visitor can request, and how many show at once. */
const DAYS_AHEAD = 21;
const DAY_WINDOW = 7;

/** Local YYYY-MM-DD, built by hand so a late-night visit is not shifted to UTC. */
function isoLocal(d: Date) {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

function nextDays(): Day[] {
  const today = new Date();
  return Array.from({ length: DAYS_AHEAD }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    return {
      value: isoLocal(d),
      weekday: i === 0 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" }),
      label: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    };
  });
}

const selectClass =
  "text-ink block w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent text-[15px] leading-snug font-bold outline-none disabled:cursor-not-allowed";

function SelectField({
  icon: Icon,
  label,
  id,
  locked,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  id: string;
  locked?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="border-line focus-within:border-brand-strong focus-within:ring-2 focus-within:ring-brand-strong/25 flex items-center gap-3 rounded-[12px] border-[1.5px] bg-white px-3.5 py-2.5 transition-colors duration-200">
      <Icon className="text-charcoal size-5 shrink-0" aria-hidden />
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="text-charcoal block text-xs leading-tight">
          {label}
        </label>
        {children}
      </div>
      {locked ? (
        <Lock className="text-charcoal size-4 shrink-0" aria-hidden />
      ) : (
        <ChevronDown className="text-ink pointer-events-none size-4 shrink-0" aria-hidden />
      )}
    </div>
  );
}

/**
 * Appointment request panel, shared by /book and each doctor's profile.
 * The hospital has no live slot data, so the visitor proposes a day and a time of day;
 * the team confirms by phone. Nothing here pretends to be a confirmed booking.
 */
export function AppointmentPanel({
  doctors,
  initialDoctor,
  initialSpeciality,
  lockDoctor = false,
}: {
  doctors: PanelDoctor[];
  initialDoctor?: string;
  initialSpeciality?: string;
  lockDoctor?: boolean;
}) {
  const base = useId();
  const id = (n: string) => `${base}-${n}`;

  const first = doctors.find((d) => d.slug === initialDoctor);
  const [doctor, setDoctor] = useState(first?.slug ?? "");
  const [speciality, setSpeciality] = useState(
    initialSpeciality &&
      (first ?? doctors[0])?.specialities.some((s) => s.id === initialSpeciality)
      ? initialSpeciality
      : "",
  );
  // Days depend on the visitor's clock, so they are built after mount (no hydration mismatch).
  const [days, setDays] = useState<Day[]>([]);
  const [dayPage, setDayPage] = useState(0);
  const [date, setDate] = useState("");
  /** The exact chosen slot, 24h "HH:MM" (e.g. "09:20"), or "" until picked. */
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const list = nextDays();
    setDays(list);
    setDate(list[0]?.value ?? "");
  }, []);

  const submit = api.appointment.request.useMutation({
    onSuccess: () => setDone(true),
  });

  const current = doctors.find((d) => d.slug === doctor);
  const specialities = useMemo(
    () => (current ? current.specialities : doctors.flatMap((d) => d.specialities)),
    [current, doctors],
  );
  const uniqueSpecialities = specialities.filter(
    (s, i, all) => all.findIndex((x) => x.id === s.id) === i,
  );
  const visibleDoctors = speciality
    ? doctors.filter((d) => d.specialities.some((s) => s.id === speciality))
    : doctors;

  // A week of days at a time, with the arrows paging through the three weeks.
  const lastDayPage = Math.max(0, Math.ceil(days.length / DAY_WINDOW) - 1);
  const visibleDays = days.slice(
    dayPage * DAY_WINDOW,
    dayPage * DAY_WINDOW + DAY_WINDOW,
  );
  const isToday = date.length > 0 && date === days[0]?.value;
  // Recomputed on every render the chosen day could affect, so "past slots"
  // on today stay accurate as the clock moves while the form is open.
  const periodSlots = PERIODS.map((p) => ({
    ...p,
    slots: date ? slotsInPeriod(p, isToday) : [],
  }));

  function validate() {
    const e: Record<string, string> = {};
    if (!doctor) e.doctor = "Please choose a doctor.";
    if (!date) e.date = "Please choose a day.";
    if (!time) e.time = "Please choose a time slot.";
    // A chosen slot for today can tip into the past while the form sits
    // open; catch it here rather than silently submitting a stale time.
    else if (isToday) {
      const [h, m] = time.split(":").map(Number);
      const slotMin = (h ?? 0) * 60 + (m ?? 0);
      const now = new Date();
      if (slotMin <= now.getHours() * 60 + now.getMinutes())
        e.time = "That time has passed — please pick another slot.";
    }
    if (name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(phone))
      e.phone = "Please enter a 10-digit mobile number starting with 6, 7, 8 or 9.";
    if (!consent) e.consent = "Please tick the box so we may call you back.";
    return e;
  }

  if (done) {
    return (
      <div className="border-line rounded-[28px] border bg-white p-8 text-center sm:p-12">
        <CheckCircle2 className="text-brand-deep mx-auto size-12" aria-hidden />
        <h2 role="status" className="font-display text-ink mt-4 text-2xl font-extrabold">
          Thank you. We&rsquo;ve received your request.
        </h2>
        <p className="text-charcoal mx-auto mt-2 max-w-[44ch]">
          This is a request, not a confirmed slot. Our team will call you on the number you
          gave to confirm the time. In a hurry? Call{" "}
          <a className="text-brand-deep font-bold underline" href={`tel:${BRAND.helpline.tel}`}>
            {BRAND.helpline.label}
          </a>
          .
        </p>
        <Link
          href="/"
          className="text-brand-deep mt-6 inline-block text-[0.95rem] font-bold underline underline-offset-4"
        >
          Back to home
        </Link>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={id(`${k}-error`)} className="text-brand-deep mt-1.5 text-[0.85rem]">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form
      noValidate
      aria-label="Request an appointment"
      onSubmit={(e) => {
        e.preventDefault();
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length) {
          errorRef.current?.focus();
          return;
        }
        submit.mutate({
          doctor,
          speciality: speciality || undefined,
          date,
          timeOfDay: periodFor(time),
          slotTime: time,
          name: name.trim(),
          phone,
          consent: true,
          website,
        });
      }}
      className="border-line shadow-soft-pink rounded-[28px] border bg-white p-5 sm:p-8"
    >
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden
          className="bg-brand-tint-1 text-brand-deep grid size-12 shrink-0 place-items-center rounded-[16px]"
        >
          <CalendarDays className="size-6" />
        </span>
        <div>
          <h2 className="font-display text-ink text-xl font-extrabold sm:text-2xl">
            Book an Appointment
          </h2>
          <p className="text-charcoal mt-1 text-[0.95rem]">
            Choose a day and a time that works for you. Our team will call you to
            confirm the exact time.
          </p>
        </div>
      </div>

      {/* The selected doctor's own photo and credentials, so the person the
          visitor is booking is the first thing they see on the panel. */}
      {current && (current.photo ?? current.qualification ?? current.department) && (
        <div className="border-line bg-brand-tint-1/50 mt-5 flex items-center gap-3.5 rounded-[18px] border p-3">
          <div className="from-brand-tint-1 to-brand-soft relative size-14 shrink-0 overflow-hidden rounded-full bg-gradient-to-b ring-2 ring-white shadow-sm">
            {current.photo ? (
              <Image
                src={current.photo}
                alt=""
                fill
                sizes="56px"
                style={{ objectPosition: current.photoPosition }}
                className="object-cover"
              />
            ) : (
              <span
                aria-hidden
                className="font-display text-brand-deep absolute inset-0 grid place-items-center text-[0.9rem] font-extrabold"
              >
                {initials(current.name)}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-ink truncate text-[0.95rem] font-extrabold">
              {current.name}
            </p>
            {current.department && (
              <p className="text-brand-deep truncate text-[0.8rem] font-bold">
                {current.department}
              </p>
            )}
            {current.qualification && (
              <p className="text-charcoal truncate text-[0.78rem]">
                {current.qualification}
              </p>
            )}
          </div>
        </div>
      )}

      <p
        ref={errorRef}
        tabIndex={-1}
        aria-live="polite"
        className={cn("text-brand-deep mt-3 text-[0.9rem] font-bold outline-none", !Object.keys(errors).length && "sr-only")}
      >
        {Object.keys(errors).length ? "Please check the highlighted fields." : ""}
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[270px_1fr]">
        {/* Left: where / what / who */}
        <div className="space-y-3">
          <SelectField icon={MapPin} label="Location" id={id("loc")} locked>
            <select id={id("loc")} className={selectClass} value={BRAND.branch.slug} disabled>
              <option value={BRAND.branch.slug}>{BRAND.branch.name}</option>
            </select>
          </SelectField>

          <SelectField icon={Stethoscope} label="Speciality" id={id("spec")}>
            <select
              id={id("spec")}
              className={selectClass}
              value={speciality}
              onChange={(e) => {
                const v = e.target.value;
                setSpeciality(v);
                // Drop a doctor who no longer matches the speciality.
                if (v && current && !current.specialities.some((s) => s.id === v) && !lockDoctor)
                  setDoctor("");
              }}
            >
              <option value="">Any speciality</option>
              {uniqueSpecialities.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </SelectField>

          <SelectField icon={UserRound} label="Doctor" id={id("doc")} locked={lockDoctor}>
            <select
              id={id("doc")}
              className={selectClass}
              value={doctor}
              disabled={lockDoctor}
              aria-invalid={Boolean(errors.doctor)}
              aria-describedby={errors.doctor ? id("doctor-error") : undefined}
              onChange={(e) => setDoctor(e.target.value)}
            >
              <option value="">Select doctor</option>
              {visibleDoctors.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </select>
          </SelectField>
          {err("doctor")}
        </div>

        {/* Right: when */}
        <div>
          <fieldset>
            <div className="flex items-center justify-between gap-3">
              <legend className="text-ink float-left text-[0.95rem] font-bold">
                Select a Date
              </legend>
              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDayPage((p) => Math.max(0, p - 1))}
                  disabled={dayPage === 0}
                  aria-label="Earlier days"
                  className="border-line text-ink hover:border-brand-soft hover:text-brand-deep grid size-9 place-items-center rounded-full border bg-white transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => setDayPage((p) => Math.min(lastDayPage, p + 1))}
                  disabled={dayPage >= lastDayPage}
                  aria-label="Later days"
                  className="border-line text-ink hover:border-brand-soft hover:text-brand-deep grid size-9 place-items-center rounded-full border bg-white transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-7">
              {days.length === 0 && (
                <span className="text-charcoal text-[0.9rem]">Loading days…</span>
              )}
              {visibleDays.map((d) => (
                <label key={d.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="day"
                    value={d.value}
                    checked={date === d.value}
                    onChange={() => setDate(d.value)}
                    className="peer sr-only"
                  />
                  <span className="border-line peer-checked:from-brand-strong peer-checked:border-transparent peer-checked:bg-gradient-to-b peer-checked:to-[#C8195C] peer-checked:text-white peer-focus-visible:outline-ink hover:border-brand-soft block rounded-[16px] border bg-white px-2 py-2.5 text-center text-[0.85rem] leading-tight font-bold outline-offset-2 transition-colors peer-focus-visible:outline-2">
                    {d.weekday}
                    <span className="mt-0.5 block text-[0.8rem] font-normal">
                      {d.label}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            {err("date")}
          </fieldset>

          <fieldset className="mt-6">
            <legend className="text-ink text-[0.95rem] font-bold">
              Select a Time Slot
            </legend>
            {/* The hospital has no live schedule, so every slot below is simply
                open for a visitor to propose — nothing here reflects a real
                booking system, except that a time already past today is
                naturally not offered. The team confirms the exact time by
                phone. */}
            <p className="text-charcoal mt-1 text-[0.85rem]">
              Every 20 minutes. Our team confirms the exact time when they call
              you back.
            </p>
            <div className="mt-3 space-y-5">
              {periodSlots.map((period) => (
                <div key={period.id}>
                  <p className="text-ink flex items-center gap-1.5 text-[0.85rem] font-bold">
                    <period.icon className="text-brand-deep size-4" aria-hidden />
                    {period.label}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {period.slots.length === 0 && (
                      <span className="text-charcoal text-[0.85rem]">
                        {date ? "No more slots today." : "Choose a day first."}
                      </span>
                    )}
                    {period.slots.map((s) => (
                      <label
                        key={s.value}
                        className={cn(
                          "cursor-pointer",
                          s.disabled && "cursor-not-allowed",
                        )}
                      >
                        <input
                          type="radio"
                          name="time"
                          value={s.value}
                          checked={time === s.value}
                          disabled={s.disabled}
                          onChange={() => setTime(s.value)}
                          className="peer sr-only"
                        />
                        <span
                          className={cn(
                            "border-line peer-checked:from-brand-strong peer-checked:border-transparent peer-checked:bg-gradient-to-b peer-checked:to-[#C8195C] peer-checked:text-white peer-focus-visible:outline-ink hover:border-brand-soft block min-w-[82px] rounded-[12px] border bg-white px-3 py-2 text-center text-[0.82rem] font-bold whitespace-nowrap outline-offset-2 transition-colors peer-focus-visible:outline-2",
                            s.disabled &&
                              "border-line/60 text-charcoal/40 pointer-events-none bg-[#F6F4F5] line-through",
                          )}
                        >
                          {s.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {err("time")}
          </fieldset>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={id("name")} className="text-ink block text-[0.9rem] font-bold">
                Full name
              </label>
              <input
                id={id("name")}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? id("name-error") : undefined}
                className="border-line text-ink hover:border-border-strong focus:border-brand-strong focus:ring-2 focus:ring-brand-strong/25 mt-1.5 h-[50px] w-full rounded-[12px] border-[1.5px] bg-white px-4 outline-none transition-colors duration-200"
              />
              {err("name")}
            </div>
            <div>
              <label htmlFor={id("phone")} className="text-ink block text-[0.9rem] font-bold">
                Mobile number
              </label>
              <div className="border-line focus-within:border-brand-strong focus-within:ring-2 focus-within:ring-brand-strong/25 mt-1.5 flex h-[50px] items-center overflow-hidden rounded-[12px] border-[1.5px] bg-white transition-colors duration-200">
                <span className="text-charcoal border-line border-r-[1.5px] px-3 text-[0.95rem]">+91</span>
                <input
                  id={id("phone")}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) =>
                    setPhone(
                      e.target.value
                        .replace(/\D/g, "")
                        .replace(/^(?:0|91)(?=\d{10})/, "")
                        .slice(0, 10),
                    )
                  }
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? id("phone-error") : undefined}
                  className="text-ink h-full min-w-0 flex-1 px-3 outline-none"
                />
              </div>
              {err("phone")}
            </div>
          </div>

          {/* Honeypot */}
          <div aria-hidden className="absolute left-[-9999px] h-0 overflow-hidden">
            <label htmlFor={id("website")}>Website</label>
            <input
              id={id("website")}
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="mt-5">
            <div className="flex items-start gap-3 text-[0.9rem]">
              <input
                id={id("consent")}
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? id("consent-error") : undefined}
                className="accent-brand-deep mt-0.5 size-4 shrink-0"
              />
              <label htmlFor={id("consent")} className="text-charcoal">
                I agree to be contacted about my appointment. See our{" "}
                <a
                  href="/privacy"
                  className="text-brand-deep font-bold underline underline-offset-4"
                >
                  privacy policy
                </a>
                .
              </label>
            </div>
            {err("consent")}
          </div>

          {submit.isError && (
            <p role="alert" className="text-brand-deep mt-4 text-[0.9rem]">
              {submit.error.message}
            </p>
          )}

          <Button type="submit" size="lg" className="mt-6 gap-2" disabled={submit.isPending}>
            <CalendarDays className="size-5" aria-hidden />
            {submit.isPending ? "Sending…" : "Request Appointment"}
          </Button>
        </div>
      </div>
    </form>
  );
}
