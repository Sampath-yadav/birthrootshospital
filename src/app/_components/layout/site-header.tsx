"use client";

import { CalendarCheck, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "~/components/ui/button";
import { BRAND } from "~/config/brand";
import { BOOK_HREF } from "~/config/navigation";
import { cn } from "~/lib/utils";
import { MainNav } from "./main-nav";
import { MobileDrawer } from "./mobile-drawer";
import { SiteLogo } from "./site-logo";
import { HeaderActions } from "./header-actions";

const SOLID_AFTER = 80;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > SOLID_AFTER);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isHome, pathname]);

  const solid = !isHome || scrolled;

  return (
    <>
      <header
        data-solid={solid}
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out"
      >
        <div
          className={cn(
            "mx-auto mt-3 w-[94%] max-w-[1500px] rounded-[26px] border px-4 transition-all duration-[350ms] ease-out sm:mt-4",
            solid
              ? "border-[#F9E6EF] bg-white shadow-[0_6px_28px_-6px_rgba(214,51,108,0.16)]"
              : "border-white/40 bg-white/30 shadow-[0_6px_24px_-10px_rgba(0,0,0,0.1)] backdrop-blur-[16px]",
          )}
        >
          {/* Desktop: one row */}
          <div className="hidden h-[var(--header-main)] items-center gap-1 min-[1360px]:flex">
            <SiteLogo className="h-12" />

            <MainNav solid={solid} />

            <div className="ml-auto flex items-center gap-2">
              <HeaderActions />

              {/* Helpline pill */}
              <a
                href={`tel:${BRAND.helpline.tel}`}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.82rem] font-bold text-[#4A1535] transition-all duration-200 hover:text-brand-deep",
                  solid
                    ? "border-[#F9E6EF] bg-white hover:border-brand-deep"
                    : "border-white/50 bg-white/40 hover:bg-white/60",
                )}
              >
                <Phone className="size-4" aria-hidden />
                {BRAND.helpline.label}
              </a>

              {/* Book CTA */}
              <Button asChild className="shrink-0 gap-2 rounded-full px-5 shadow-md">
                <Link href={BOOK_HREF}>
                  <CalendarCheck className="size-4" aria-hidden />
                  Book Appointment
                </Link>
              </Button>
            </div>
          </div>

          {/* Mobile / tablet bar */}
          <div className="flex h-[var(--header-main)] items-center gap-2 min-[1360px]:hidden">
            <SiteLogo className="mr-auto h-10 sm:h-12" />
            <a
              href={`tel:${BRAND.helpline.tel}`}
              aria-label="Call helpline"
              className="grid size-10 place-items-center rounded-full text-[#4A1535] transition-colors hover:bg-[#FCE4EC]"
            >
              <Phone className="size-5" aria-hidden />
            </a>
            <MobileDrawer />
          </div>
        </div>
      </header>
      {!isHome && <div aria-hidden className="h-[calc(var(--header-h)+16px)]" />}
    </>
  );
}
