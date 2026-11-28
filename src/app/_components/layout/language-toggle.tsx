"use client";

import { useState } from "react";

import { cn } from "~/lib/utils";

const OPTIONS = [
  { code: "en", label: "EN", full: "English" },
  { code: "te", label: "తెలుగు", full: "Telugu" },
] as const;

export function LanguageToggle({
  className,
  solid = true,
}: {
  className?: string;
  solid?: boolean;
}) {
  const [lang, setLang] = useState<(typeof OPTIONS)[number]["code"]>("en");

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "inline-flex h-10 shrink-0 items-center rounded-full border p-0.5",
        solid
          ? "border-[#F9E6EF] bg-white"
          : "border-white/25 bg-white/10",
        className,
      )}
    >
      {OPTIONS.map((o) => {
        const active = lang === o.code;
        return (
          <button
            key={o.code}
            type="button"
            lang={o.code}
            aria-pressed={active}
            aria-label={o.full}
            onClick={() => setLang(o.code)}
            className={cn(
              "h-7 rounded-full px-2.5 text-xs font-bold transition-colors",
              active
                ? "bg-brand-deep text-white"
                : solid
                  ? "text-[#4A1535] hover:bg-[#FCE4EC]"
                  : "text-white/80 hover:bg-white/15",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
