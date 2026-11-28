"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { HeaderSearch } from "./header-search";

export function HeaderActions() {
  const [searchOpen, setSearchOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setSearchOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const iconBtn =
    "inline-flex size-9 items-center justify-center rounded-full text-[#4A1535] transition-colors duration-200 hover:bg-[#FCE4EC] hover:text-brand-deep";

  return (
    <div ref={wrap} className="relative flex items-center gap-1">
      <button
        type="button"
        className={iconBtn}
        aria-label={searchOpen ? "Close search" : "Search doctor or speciality"}
        aria-expanded={searchOpen}
        onClick={() => setSearchOpen((o) => !o)}
      >
        {searchOpen ? (
          <X className="size-[18px]" aria-hidden />
        ) : (
          <Search className="size-[18px]" aria-hidden />
        )}
      </button>

      {searchOpen && (
        <div className="absolute top-full right-0 z-50 mt-3 w-[min(24rem,90vw)] rounded-xl border border-[#F9E6EF] bg-white p-3 shadow-[0_12px_32px_-8px_rgba(30,26,25,0.18)]">
          <HeaderSearch />
        </div>
      )}
    </div>
  );
}
