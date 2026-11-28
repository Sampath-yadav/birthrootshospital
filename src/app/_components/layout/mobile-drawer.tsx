"use client";

import {
  CalendarCheck,
  ChevronDown,
  Heart,
  Home,
  Info,
  MapPin,
  Menu,
  Phone,
  Stethoscope,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";

import { Button } from "~/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";
import { BRAND } from "~/config/brand";
import { isActive, NAV_ITEMS, BOOK_HREF } from "~/config/navigation";
import { cn } from "~/lib/utils";
import { HeaderSearch } from "./header-search";

const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  "About Us": Info,
  "Our Services": Stethoscope,
  "Fertility & IVF": Heart,
  "Our Specialists": Users,
  "Reach Us": MapPin,
};

const rowClass =
  "flex min-h-[48px] w-full items-center gap-3 rounded-xl px-3 text-left text-[0.95rem] font-semibold text-[#343034] transition-colors hover:bg-[#FCE8F2] active:bg-[#FCE8F2]";

export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const baseId = useId();

  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="text-[#4A1535]"
        >
          <Menu className="size-6" aria-hidden />
        </Button>
      </SheetTrigger>
      <SheetContent
        aria-describedby={undefined}
        className="bg-[#FFF9FC] max-[767px]:w-[90vw]"
      >
        {/* Header: logo + heading + divider */}
        <div className="flex items-center gap-3 border-b border-[#FCE8F2] px-4 py-3.5 pr-14">
          <Image
            src={BRAND.logo.src}
            alt={BRAND.logo.alt}
            width={BRAND.logo.width}
            height={BRAND.logo.height}
            sizes="140px"
            className="h-9 w-auto object-contain object-left"
          />
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Site navigation and contact options
          </SheetDescription>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4">
          <HeaderSearch />

          <nav aria-label="Mobile">
            <ul className="space-y-0.5">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item, pathname);
                const Icon = NAV_ICONS[item.label];
                if (!item.children) {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          rowClass,
                          active && "bg-[#FCE8F2] text-[#D92D78]",
                        )}
                      >
                        {Icon && <Icon className="size-[18px] opacity-70" aria-hidden />}
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const isOpen = expanded === item.label;
                const panelId = `${baseId}-${item.label.replace(/\W+/g, "-")}`;
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setExpanded(isOpen ? null : item.label)}
                      className={cn(
                        rowClass,
                        "justify-between",
                        active && "text-[#D92D78]",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        {Icon && <Icon className="size-[18px] opacity-70" aria-hidden />}
                        {item.label}
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-5 transition-transform duration-200",
                          isOpen && "rotate-180",
                        )}
                        aria-hidden
                      />
                    </button>
                    <ul
                      id={panelId}
                      hidden={!isOpen}
                      className="mt-0.5 mb-1 ml-5 space-y-0.5 border-l-2 border-[#FCE8F2] pl-3"
                    >
                      {item.children.map((leaf) => (
                        <li key={leaf.href}>
                          <Link
                            href={leaf.href}
                            onClick={close}
                            className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 text-[0.88rem] font-medium text-[#343034] transition-colors hover:bg-[#FCE8F2]"
                          >
                            {leaf.label}
                            {leaf.badge && (
                              <span className="rounded-full bg-[#EF4B9A] px-2 py-0.5 text-[11px] leading-none font-bold text-white">
                                {leaf.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom action area */}
        <div className="space-y-2.5 border-t border-[#FCE8F2] px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <a
            href={`tel:${BRAND.helpline.tel}`}
            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#343034] text-[0.95rem] font-bold text-white transition-colors active:bg-[#514B4C]"
          >
            <Phone className="size-[18px]" aria-hidden />
            {BRAND.helpline.label}
          </a>
          <Link
            href={BOOK_HREF}
            onClick={close}
            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#EF4B9A] text-[0.95rem] font-bold text-white shadow-[0_6px_18px_-6px_rgba(217,45,120,0.5)] transition-colors active:bg-[#D92D78]"
          >
            <CalendarCheck className="size-[18px]" aria-hidden />
            Book Appointment
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
