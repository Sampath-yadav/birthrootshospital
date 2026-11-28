"use client";

import {
  Briefcase,
  CalendarDays,
  FileText,
  GraduationCap,
  Stethoscope,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "~/lib/utils";

export type ProfileSection = { id: string; label: string };

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  book: CalendarDays,
  about: FileText,
  qualifications: GraduationCap,
  expertise: Stethoscope,
  experience: Briefcase,
  awards: Trophy,
};

/**
 * The profile's section nav: a sidebar on desktop, a sticky scrolling row of
 * chips on mobile. It highlights whichever section is currently in view and
 * scrolls smoothly to the one you pick (instantly, if you prefer reduced
 * motion). Only sections the doctor actually has are ever passed in.
 */
export function ProfileNav({ sections }: { sections: ProfileSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        // The entry nearest the top of the viewport wins.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
    setActive(id);
    // Move keyboard focus with the page, not just the scroll position.
    el.focus({ preventScroll: true });
  };

  return (
    <nav
      aria-label="Sections of this profile"
      className="lg:bg-brand-tint-1/60 lg:border-line/70 sticky top-[var(--header-h)] z-20 -mx-4 bg-white/85 px-4 py-3 backdrop-blur sm:mx-0 sm:px-0 lg:top-[calc(var(--header-h)+24px)] lg:rounded-[26px] lg:border lg:bg-white lg:p-3 lg:backdrop-blur-none"
    >
      <ul className="scrollbar-none flex gap-2 overflow-x-auto lg:flex-col lg:gap-1.5 lg:overflow-visible">
        {sections.map((s) => {
          const Icon = ICONS[s.id] ?? FileText;
          const on = active === s.id;
          return (
            <li key={s.id} className="shrink-0 lg:shrink">
              <a
                href={`#${s.id}`}
                onClick={go(s.id)}
                aria-current={on ? "true" : undefined}
                className={cn(
                  "inline-flex w-full items-center gap-2.5 rounded-full px-4 py-2.5 text-[0.86rem] font-bold whitespace-nowrap transition-all duration-300 lg:rounded-[16px] lg:px-4 lg:py-3",
                  on
                    ? "from-brand-strong bg-gradient-to-r to-[#C8195C] text-white shadow-[0_10px_24px_-12px_rgba(200,25,92,0.8)]"
                    : "text-ink hover:bg-brand-tint-1 border-line border bg-white lg:border-transparent lg:bg-transparent",
                )}
              >
                <Icon
                  className={cn(
                    "size-4 shrink-0",
                    on ? "text-white" : "text-brand-deep",
                  )}
                  aria-hidden
                />
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
